defmodule WseApiWeb.EventController do
  use WseApiWeb, :controller

  alias WseApi.Events

  def index(conn, _params) do
    events = Events.list_events()
    json(conn, %{data: Enum.map(events, &event_json/1)})
  end

  def create(conn, %{"event" => params}) do
    case Events.create_event(params) do
      {:ok, event} ->
        conn |> put_status(:created) |> json(%{data: event_json(event)})
      {:error, changeset} ->
        conn |> put_status(:unprocessable_entity) |> json(%{errors: format_errors(changeset)})
    end
  end

  def update(conn, %{"id" => id, "event" => params}) do
    with {:ok, event} <- Events.get_event(id),
         {:ok, updated} <- Events.update_event(event, params) do
      json(conn, %{data: event_json(updated)})
    else
      {:error, :not_found} -> conn |> put_status(:not_found) |> json(%{error: "Not found"})
      {:error, changeset} -> conn |> put_status(:unprocessable_entity) |> json(%{errors: format_errors(changeset)})
    end
  end

  def delete(conn, %{"id" => id}) do
    with {:ok, event} <- Events.get_event(id),
         {:ok, _} <- Events.delete_event(event) do
      send_resp(conn, :no_content, "")
    else
      {:error, :not_found} -> conn |> put_status(:not_found) |> json(%{error: "Not found"})
    end
  end

  defp event_json(event) do
    %{id: event.id, title: event.title, date: event.date, description: event.description, tag: event.tag, sort_order: event.sort_order}
  end

  defp format_errors(changeset) do
    Ecto.Changeset.traverse_errors(changeset, fn {msg, opts} ->
      Regex.replace(~r"%{(\w+)}", msg, fn _, key ->
        opts |> Keyword.get(String.to_existing_atom(key), key) |> to_string()
      end)
    end)
  end
end
