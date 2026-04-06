defmodule WseApi.Repo.Migrations.CreateEvents do
  use Ecto.Migration

  def change do
    create table(:events) do
      add :title, :string, null: false
      add :date, :string
      add :description, :string
      add :tag, :string
      add :sort_order, :integer

      timestamps()
    end
  end
end
