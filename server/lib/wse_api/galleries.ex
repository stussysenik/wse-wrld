defmodule WseApi.Galleries do
  @moduledoc """
  The Galleries context for managing monthly gallery data.
  """

  import Ecto.Query
  alias WseApi.Repo
  alias WseApi.Galleries.GalleryMonth

  @doc """
  Returns all gallery months ordered by year desc, month desc.
  """
  def list_gallery_months do
    GalleryMonth
    |> order_by([g], [desc: g.year, desc: g.month])
    |> Repo.all()
  end

  @doc """
  Gets a gallery month by slug.

  Raises `Ecto.NoResultsError` if no record is found.
  """
  def get_gallery_month_by_slug!(slug) do
    Repo.get_by!(GalleryMonth, slug: slug)
  end

  @doc """
  Creates a gallery month.
  """
  def create_gallery_month(attrs) do
    %GalleryMonth{}
    |> GalleryMonth.changeset(attrs)
    |> Repo.insert()
  end

  @doc """
  Updates a gallery month.
  """
  def update_gallery_month(%GalleryMonth{} = gallery_month, attrs) do
    gallery_month
    |> GalleryMonth.changeset(attrs)
    |> Repo.update()
  end

  @doc """
  Deletes a gallery month.
  """
  def delete_gallery_month(%GalleryMonth{} = gallery_month) do
    Repo.delete(gallery_month)
  end
end
