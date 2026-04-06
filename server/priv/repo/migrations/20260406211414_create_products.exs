defmodule WseApi.Repo.Migrations.CreateProducts do
  use Ecto.Migration

  def change do
    create table(:products) do
      add :name, :string, null: false
      add :slug, :string, null: false
      add :category, :string, null: false
      add :price_cents, :integer, null: false
      add :image_key, :string
      add :description, :string

      timestamps()
    end

    create unique_index(:products, [:slug])
  end
end
