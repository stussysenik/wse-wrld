defmodule WseApiWeb.ArtistController do
  use WseApiWeb, :controller

  alias WseApi.Artists

  def index(conn, _params) do
    artists = Artists.list_artists()
    json(conn, %{data: Enum.map(artists, &artist_json/1)})
  end

  def show(conn, %{"slug" => slug}) do
    case Artists.get_artist(slug) do
      {:ok, artist} ->
        json(conn, %{data: artist_json(artist)})

      {:error, :not_found} ->
        conn
        |> put_status(:not_found)
        |> json(%{error: "Artist not found"})
    end
  end

  defp artist_json(artist) do
    %{
      id: artist.id,
      slug: artist.slug,
      name: artist.name,
      initial: artist.initial,
      role: artist.role,
      bio: artist.bio,
      image: "assets/#{artist.image_key}"
    }
  end
end
