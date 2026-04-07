defmodule WseApiWeb.ShowController do
  use WseApiWeb, :controller

  alias WseApi.Shows
  alias WseApi.Shows.Show

  def index(conn, _params) do
    shows = Shows.list_shows()
    json(conn, %{data: Enum.map(shows, &show_json/1)})
  end

  def show(conn, %{"slug" => slug}) do
    case Shows.get_show(slug) do
      {:ok, show} ->
        json(conn, %{data: show_json(show)})

      {:error, :not_found} ->
        conn
        |> put_status(:not_found)
        |> json(%{error: "Show not found"})
    end
  end

  defp show_json(%Show{} = show) do
    %{
      id: show.id,
      slug: show.slug,
      title: show.title,
      date: show.date,
      description: show.description,
      tag: show.tag,
      hero_image: "assets/#{show.hero_image}",
      gallery_images: Show.decoded_gallery_images(show),
      artists: Show.decoded_artists(show)
    }
  end
end
