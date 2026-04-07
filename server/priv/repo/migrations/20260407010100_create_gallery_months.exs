defmodule WseApi.Repo.Migrations.CreateGalleryMonths do
  use Ecto.Migration

  def change do
    create table(:gallery_months) do
      add :slug, :string, null: false
      add :title, :string, null: false
      add :month, :integer, null: false
      add :year, :integer, null: false
      add :images, :text, default: "[]"

      timestamps()
    end

    create unique_index(:gallery_months, [:slug])
  end
end
