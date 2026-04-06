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
