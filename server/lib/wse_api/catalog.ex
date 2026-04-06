defmodule WseApi.Catalog do
  @moduledoc """
  The Catalog context for managing products.
  """

  import Ecto.Query
  alias WseApi.Repo
  alias WseApi.Catalog.Product

  @doc """
  Returns all products ordered by name.
  """
  def list_products do
    Product
    |> order_by(:name)
    |> Repo.all()
  end

  @doc """
  Returns products filtered by category, ordered by name.
  """
  def list_products(category) do
    Product
    |> where(category: ^category)
    |> order_by(:name)
    |> Repo.all()
  end

  @doc """
  Gets a product by slug.

  Returns `{:ok, product}` or `{:error, :not_found}`.
  """
  def get_product(slug) do
    case Repo.get_by(Product, slug: slug) do
      nil -> {:error, :not_found}
      product -> {:ok, product}
    end
  end
end
