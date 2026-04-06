defmodule WseApi.Faqs do
  @moduledoc """
  The Faqs context for managing frequently asked questions.
  """

  import Ecto.Query
  alias WseApi.Repo
  alias WseApi.Faqs.Faq

  @doc """
  Returns all FAQs ordered by sort_order.
  """
  def list_faqs do
    Faq
    |> order_by(:sort_order)
    |> Repo.all()
  end

  def get_faq(id) do
    case Repo.get(Faq, id) do
      nil -> {:error, :not_found}
      faq -> {:ok, faq}
    end
  end

  def create_faq(attrs) do
    %Faq{}
    |> Faq.changeset(attrs)
    |> Repo.insert()
  end

  def update_faq(%Faq{} = faq, attrs) do
    faq
    |> Faq.changeset(attrs)
    |> Repo.update()
  end

  def delete_faq(%Faq{} = faq) do
    Repo.delete(faq)
  end
end
