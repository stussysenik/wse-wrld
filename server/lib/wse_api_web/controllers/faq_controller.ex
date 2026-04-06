defmodule WseApiWeb.FaqController do
  use WseApiWeb, :controller

  alias WseApi.Faqs

  def index(conn, _params) do
    faqs = Faqs.list_faqs()
    json(conn, %{data: Enum.map(faqs, &faq_json/1)})
  end

  def create(conn, %{"faq" => params}) do
    case Faqs.create_faq(params) do
      {:ok, faq} ->
        conn |> put_status(:created) |> json(%{data: faq_json(faq)})
      {:error, changeset} ->
        conn |> put_status(:unprocessable_entity) |> json(%{errors: format_errors(changeset)})
    end
  end

  def update(conn, %{"id" => id, "faq" => params}) do
    with {:ok, faq} <- Faqs.get_faq(id),
         {:ok, updated} <- Faqs.update_faq(faq, params) do
      json(conn, %{data: faq_json(updated)})
    else
      {:error, :not_found} -> conn |> put_status(:not_found) |> json(%{error: "Not found"})
      {:error, changeset} -> conn |> put_status(:unprocessable_entity) |> json(%{errors: format_errors(changeset)})
    end
  end

  def delete(conn, %{"id" => id}) do
    with {:ok, faq} <- Faqs.get_faq(id),
         {:ok, _} <- Faqs.delete_faq(faq) do
      send_resp(conn, :no_content, "")
    else
      {:error, :not_found} -> conn |> put_status(:not_found) |> json(%{error: "Not found"})
    end
  end

  defp faq_json(faq) do
    %{id: faq.id, question: faq.question, answer: faq.answer, sort_order: faq.sort_order}
  end

  defp format_errors(changeset) do
    Ecto.Changeset.traverse_errors(changeset, fn {msg, opts} ->
      Regex.replace(~r"%{(\w+)}", msg, fn _, key ->
        opts |> Keyword.get(String.to_existing_atom(key), key) |> to_string()
      end)
    end)
  end
end
