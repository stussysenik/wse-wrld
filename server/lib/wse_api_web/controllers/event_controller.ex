defmodule WseApiWeb.EventController do
  use WseApiWeb, :controller

  alias WseApi.Events

  def index(conn, _params) do
    events = Events.list_events()

    json(conn, %{
      data:
        Enum.map(events, fn event ->
          %{
            id: event.id,
            title: event.title,
            date: event.date,
            description: event.description,
            tag: event.tag,
            sort_order: event.sort_order
          }
        end)
    })
  end
end
