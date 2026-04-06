defmodule WseApiWeb.HealthController do
  use WseApiWeb, :controller

  def index(conn, _params) do
    json(conn, %{status: "ok", app: "wse_api"})
  end
end
