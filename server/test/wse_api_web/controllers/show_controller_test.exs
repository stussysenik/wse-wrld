defmodule WseApiWeb.ShowControllerTest do
  use WseApiWeb.ConnCase

  alias WseApi.Repo
  alias WseApi.Shows.Show

  setup do
    Repo.insert!(%Show{
      slug: "test-show",
      title: "Test Show",
      date: "2024",
      description: "A test show description",
      tag: "Exhibition",
      hero_image: "test_hero.jpg",
      gallery_images: Jason.encode!(["assets/img1.jpg", "assets/img2.jpg"]),
      artists: Jason.encode!(["Artist One", "Artist Two"])
    })

    :ok
  end

  describe "GET /api/shows" do
    test "returns all shows", %{conn: conn} do
      conn = get(conn, ~p"/api/shows")
      assert %{"data" => shows} = json_response(conn, 200)
      assert length(shows) == 1
    end

    test "returns correct JSON structure", %{conn: conn} do
      conn = get(conn, ~p"/api/shows")
      assert %{"data" => [show]} = json_response(conn, 200)
      assert show["slug"] == "test-show"
      assert show["title"] == "Test Show"
      assert show["date"] == "2024"
      assert show["description"] == "A test show description"
      assert show["tag"] == "Exhibition"
      assert show["hero_image"] == "assets/test_hero.jpg"
      assert show["gallery_images"] == ["assets/img1.jpg", "assets/img2.jpg"]
      assert show["artists"] == ["Artist One", "Artist Two"]
    end
  end

  describe "GET /api/shows/:slug" do
    test "returns a show by slug", %{conn: conn} do
      conn = get(conn, ~p"/api/shows/test-show")
      assert %{"data" => show} = json_response(conn, 200)
      assert show["title"] == "Test Show"
    end

    test "returns 404 for nonexistent slug", %{conn: conn} do
      conn = get(conn, ~p"/api/shows/does-not-exist")
      assert %{"error" => "Show not found"} = json_response(conn, 404)
    end
  end
end
