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

  def create(conn, %{"artist" => params}) do
    case Artists.create_artist(params) do
      {:ok, artist} ->
        conn |> put_status(:created) |> json(%{data: artist_json(artist)})
      {:error, changeset} ->
        conn |> put_status(:unprocessable_entity) |> json(%{errors: format_errors(changeset)})
    end
  end

  def update(conn, %{"slug" => slug, "artist" => params}) do
    with {:ok, artist} <- Artists.get_artist(slug),
         {:ok, updated} <- Artists.update_artist(artist, params) do
      json(conn, %{data: artist_json(updated)})
    else
      {:error, :not_found} -> conn |> put_status(:not_found) |> json(%{error: "Not found"})
      {:error, changeset} -> conn |> put_status(:unprocessable_entity) |> json(%{errors: format_errors(changeset)})
    end
  end

  def delete(conn, %{"slug" => slug}) do
    with {:ok, artist} <- Artists.get_artist(slug),
         {:ok, _} <- Artists.delete_artist(artist) do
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
