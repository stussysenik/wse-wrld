defmodule WseApiWeb.FaqController do
  use WseApiWeb, :controller

  alias WseApi.Faqs

  def index(conn, _params) do
    faqs = Faqs.list_faqs()

    json(conn, %{
      data:
        Enum.map(faqs, fn faq ->
          %{
            id: faq.id,
            question: faq.question,
            answer: faq.answer,
            sort_order: faq.sort_order
          }
        end)
    })
  end
end
