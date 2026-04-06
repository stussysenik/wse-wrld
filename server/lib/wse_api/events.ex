defmodule WseApi.Events do
  @moduledoc """
  The Events context for managing events.
  """

  import Ecto.Query
  alias WseApi.Repo
  alias WseApi.Events.Event

  @doc """
  Returns all events ordered by sort_order.
  """
  def list_events do
    Event
    |> order_by(:sort_order)
    |> Repo.all()
  end
end
