defmodule WseApi.Artists.Artist do
  use Ecto.Schema
  import Ecto.Changeset

  schema "artists" do
    field :name, :string
    field :slug, :string
    field :initial, :string
    field :role, :string
    field :bio, :string
    field :image_key, :string

    timestamps()
  end

  @doc false
  def changeset(artist, attrs) do
    artist
    |> cast(attrs, [:name, :slug, :initial, :role, :bio, :image_key])
    |> validate_required([:name, :slug])
    |> unique_constraint(:slug)
  end
end
