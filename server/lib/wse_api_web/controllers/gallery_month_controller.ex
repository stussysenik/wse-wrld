defmodule WseApiWeb.GalleryMonthController do
  use WseApiWeb, :controller

  alias WseApi.Galleries

  def index(conn, _params) do
    gallery_months = Galleries.list_gallery_months()
    json(conn, %{data: Enum.map(gallery_months, &gallery_month_json/1)})
  end

  def show(conn, %{"slug" => slug}) do
    try do
      gallery_month = Galleries.get_gallery_month_by_slug!(slug)
      json(conn, %{data: gallery_month_json(gallery_month)})
    rescue
      Ecto.NoResultsError ->
        conn
        |> put_status(:not_found)
        |> json(%{error: "Gallery not found"})
    end
  end

  defp gallery_month_json(gallery_month) do
    %{
      id: gallery_month.id,
      slug: gallery_month.slug,
      title: gallery_month.title,
      month: gallery_month.month,
      year: gallery_month.year,
      images: Jason.decode!(gallery_month.images)
    }
  end
end
