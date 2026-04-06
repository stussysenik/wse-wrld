defmodule WseApiWeb.ProductController do
  use WseApiWeb, :controller

  alias WseApi.Catalog

  def index(conn, %{"category" => category}) do
    products = Catalog.list_products(category)
    json(conn, %{data: Enum.map(products, &product_json/1)})
  end

  def index(conn, _params) do
    products = Catalog.list_products()
    json(conn, %{data: Enum.map(products, &product_json/1)})
  end

  def show(conn, %{"slug" => slug}) do
    case Catalog.get_product(slug) do
      {:ok, product} ->
        json(conn, %{data: product_json(product)})

      {:error, :not_found} ->
        conn
        |> put_status(:not_found)
        |> json(%{error: "Product not found"})
    end
  end

  def create(conn, %{"product" => params}) do
    case Catalog.create_product(params) do
      {:ok, product} ->
        conn |> put_status(:created) |> json(%{data: product_json(product)})
      {:error, changeset} ->
        conn |> put_status(:unprocessable_entity) |> json(%{errors: format_errors(changeset)})
    end
  end

  def update(conn, %{"slug" => slug, "product" => params}) do
    with {:ok, product} <- Catalog.get_product(slug),
         {:ok, updated} <- Catalog.update_product(product, params) do
      json(conn, %{data: product_json(updated)})
    else
      {:error, :not_found} -> conn |> put_status(:not_found) |> json(%{error: "Not found"})
      {:error, changeset} -> conn |> put_status(:unprocessable_entity) |> json(%{errors: format_errors(changeset)})
    end
  end

  def delete(conn, %{"slug" => slug}) do
    with {:ok, product} <- Catalog.get_product(slug),
         {:ok, _} <- Catalog.delete_product(product) do
      send_resp(conn, :no_content, "")
    else
      {:error, :not_found} -> conn |> put_status(:not_found) |> json(%{error: "Not found"})
    end
  end

  defp format_errors(changeset) do
    Ecto.Changeset.traverse_errors(changeset, fn {msg, opts} ->
      Regex.replace(~r"%{(\w+)}", msg, fn _, key ->
        opts |> Keyword.get(String.to_existing_atom(key), key) |> to_string()
      end)
    end)
  end

  defp product_json(product) do
    %{
      id: product.id,
      slug: product.slug,
      name: product.name,
      category: product.category,
      price: format_price(product.price_cents),
      price_cents: product.price_cents,
      image: "assets/#{product.image_key}",
      description: product.description
    }
  end

  defp format_price(cents) do
    dollars = div(cents, 100)
    "$#{dollars}"
  end
end
