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
end
