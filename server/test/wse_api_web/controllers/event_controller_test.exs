defmodule WseApiWeb.EventControllerTest do
  use WseApiWeb.ConnCase

  alias WseApi.Repo
  alias WseApi.Events.Event

  setup do
    Repo.insert!(%Event{
      title: "Second Event",
      date: "2024",
      description: "The second event",
      tag: "Exhibition",
      sort_order: 2
    })

    Repo.insert!(%Event{
      title: "First Event",
      date: "2025",
      description: "The first event",
      tag: "Series",
      sort_order: 1
    })

    :ok
  end

  describe "GET /api/events" do
    test "returns all events ordered by sort_order", %{conn: conn} do
      conn = get(conn, ~p"/api/events")
      assert %{"data" => events} = json_response(conn, 200)
      assert length(events) == 2
      assert hd(events)["title"] == "First Event"
    end

    test "returns correct JSON structure", %{conn: conn} do
      conn = get(conn, ~p"/api/events")
      assert %{"data" => [event | _]} = json_response(conn, 200)
      assert Map.has_key?(event, "id")
      assert Map.has_key?(event, "title")
      assert Map.has_key?(event, "date")
      assert Map.has_key?(event, "description")
      assert Map.has_key?(event, "tag")
      assert Map.has_key?(event, "sort_order")
    end
  end
end
