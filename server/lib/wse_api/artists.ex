defmodule WseApi.Artists do
  @moduledoc """
  The Artists context for managing artist profiles.
  """

  import Ecto.Query
  alias WseApi.Repo
  alias WseApi.Artists.Artist

  @doc """
  Returns all artists ordered by name.
  """
  def list_artists do
    Artist
    |> order_by(:name)
    |> Repo.all()
  end

  @doc """
  Gets an artist by slug.

  Returns `{:ok, artist}` or `{:error, :not_found}`.
  """
  def get_artist(slug) do
    case Repo.get_by(Artist, slug: slug) do
      nil -> {:error, :not_found}
      artist -> {:ok, artist}
    end
  end

  def create_artist(attrs) do
    %Artist{}
    |> Artist.changeset(attrs)
    |> Repo.insert()
  end

  def update_artist(%Artist{} = artist, attrs) do
    artist
    |> Artist.changeset(attrs)
    |> Repo.update()
  end

  def delete_artist(%Artist{} = artist) do
    Repo.delete(artist)
  end
end
