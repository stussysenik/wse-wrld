defmodule WseApi.Shows.Show do
  use Ecto.Schema
  import Ecto.Changeset

  schema "shows" do
    field :slug, :string
    field :title, :string
    field :date, :string
    field :description, :string
    field :tag, :string
    field :hero_image, :string
    field :gallery_images, :string, default: "[]"
    field :artists, :string, default: "[]"

    timestamps()
  end

  @doc false
  def changeset(show, attrs) do
    show
    |> cast(attrs, [:slug, :title, :date, :description, :tag, :hero_image, :gallery_images, :artists])
    |> validate_required([:slug, :title, :date])
    |> unique_constraint(:slug)
  end

  @doc """
  Decodes the JSON-encoded gallery_images field into a list.
  """
  def decoded_gallery_images(%__MODULE__{gallery_images: images}) when is_binary(images) do
    case Jason.decode(images) do
      {:ok, list} -> list
      _ -> []
    end
  end

  def decoded_gallery_images(_), do: []

  @doc """
  Decodes the JSON-encoded artists field into a list.
  """
  def decoded_artists(%__MODULE__{artists: artists}) when is_binary(artists) do
    case Jason.decode(artists) do
      {:ok, list} -> list
      _ -> []
    end
  end

  def decoded_artists(_), do: []
end
