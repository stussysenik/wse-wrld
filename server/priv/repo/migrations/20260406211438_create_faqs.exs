defmodule WseApi.Repo.Migrations.CreateFaqs do
  use Ecto.Migration

  def change do
    create table(:faqs) do
      add :question, :string, null: false
      add :answer, :string, null: false
      add :sort_order, :integer

      timestamps()
    end
  end
end
