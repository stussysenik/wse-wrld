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

  def get_event(id) do
    case Repo.get(Event, id) do
      nil -> {:error, :not_found}
      event -> {:ok, event}
    end
  end

  def create_event(attrs) do
    %Event{}
    |> Event.changeset(attrs)
    |> Repo.insert()
  end

  def update_event(%Event{} = event, attrs) do
    event
    |> Event.changeset(attrs)
    |> Repo.update()
  end

  def delete_event(%Event{} = event) do
    Repo.delete(event)
  end
end
