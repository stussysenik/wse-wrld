defmodule WseApi.Shows do
  @moduledoc """
  The Shows context for managing art shows and exhibitions.
  """

  import Ecto.Query
  alias WseApi.Repo
  alias WseApi.Shows.Show

  @doc """
  Returns all shows ordered by date descending.
  """
  def list_shows do
    Show
    |> order_by(desc: :date)
    |> Repo.all()
  end

  @doc """
  Gets a show by slug.

  Raises `Ecto.NoResultsError` if no show is found.
  """
  def get_show_by_slug!(slug) do
    Repo.get_by!(Show, slug: slug)
  end

  @doc """
  Gets a show by slug.

  Returns `{:ok, show}` or `{:error, :not_found}`.
  """
  def get_show(slug) do
    case Repo.get_by(Show, slug: slug) do
      nil -> {:error, :not_found}
      show -> {:ok, show}
    end
  end

  def create_show(attrs) do
    %Show{}
    |> Show.changeset(attrs)
    |> Repo.insert()
  end

  def update_show(%Show{} = show, attrs) do
    show
    |> Show.changeset(attrs)
    |> Repo.update()
  end

  def delete_show(%Show{} = show) do
    Repo.delete(show)
  end
end
