defmodule WseApi.Repo do
  use Ecto.Repo,
    otp_app: :wse_api,
    adapter: Ecto.Adapters.SQLite3
end
