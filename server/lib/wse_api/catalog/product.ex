defmodule WseApi.Catalog.Product do
  use Ecto.Schema
  import Ecto.Changeset

  schema "products" do
    field :name, :string
    field :slug, :string
    field :category, :string
    field :price_cents, :integer
    field :image_key, :string
    field :description, :string

    timestamps()
  end

  @doc false
  def changeset(product, attrs) do
    product
    |> cast(attrs, [:name, :slug, :category, :price_cents, :image_key, :description])
    |> validate_required([:name, :slug, :category, :price_cents])
    |> unique_constraint(:slug)
  end
end
