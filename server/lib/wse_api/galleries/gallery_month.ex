defmodule WseApi.Galleries.GalleryMonth do
  use Ecto.Schema
  import Ecto.Changeset

  schema "gallery_months" do
    field :slug, :string
    field :title, :string
    field :month, :integer
    field :year, :integer
    field :images, :string, default: "[]"

    timestamps()
  end

  @doc false
  def changeset(gallery_month, attrs) do
    gallery_month
    |> cast(attrs, [:slug, :title, :month, :year, :images])
    |> validate_required([:slug, :title, :month, :year])
    |> validate_inclusion(:month, 1..12)
    |> unique_constraint(:slug)
  end
end
