defmodule WseApi.Repo.Migrations.CreateArtists do
  use Ecto.Migration

  def change do
    create table(:artists) do
      add :name, :string, null: false
      add :slug, :string, null: false
      add :initial, :string
      add :role, :string
      add :bio, :string
      add :image_key, :string

      timestamps()
    end

    create unique_index(:artists, [:slug])
  end
end
