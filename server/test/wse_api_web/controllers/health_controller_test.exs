defmodule WseApiWeb.HealthControllerTest do
  use WseApiWeb.ConnCase

  describe "GET /api/health" do
    test "returns ok status", %{conn: conn} do
      conn = get(conn, ~p"/api/health")
      assert %{"status" => "ok", "app" => "wse_api"} = json_response(conn, 200)
    end
  end
end
