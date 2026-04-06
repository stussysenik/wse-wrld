defmodule WseApi.Events.Event do
  use Ecto.Schema
  import Ecto.Changeset

  schema "events" do
    field :title, :string
    field :date, :string
    field :description, :string
    field :tag, :string
    field :sort_order, :integer

    timestamps()
  end

  @doc false
  def changeset(event, attrs) do
    event
    |> cast(attrs, [:title, :date, :description, :tag, :sort_order])
    |> validate_required([:title])
  end
end
