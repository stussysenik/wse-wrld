defmodule WseApi.Repo.Migrations.CreateShows do
  use Ecto.Migration

  def change do
    create table(:shows) do
      add :slug, :string, null: false
      add :title, :string, null: false
      add :date, :string, null: false
      add :description, :text
      add :tag, :string
      add :hero_image, :string
      add :gallery_images, :text, default: "[]"
      add :artists, :text, default: "[]"

      timestamps()
    end

    create unique_index(:shows, [:slug])
  end
end
