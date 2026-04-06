defmodule WseApiWeb.ArtistControllerTest do
  use WseApiWeb.ConnCase

  alias WseApi.Repo
  alias WseApi.Artists.Artist

  setup do
    Repo.insert!(%Artist{
      name: "Test Artist",
      slug: "test-artist",
      initial: "TA",
      role: "Painter",
      bio: "A test artist bio",
      image_key: "test_artist.jpg"
    })

    :ok
  end

  describe "GET /api/artists" do
    test "returns all artists", %{conn: conn} do
      conn = get(conn, ~p"/api/artists")
      assert %{"data" => artists} = json_response(conn, 200)
      assert length(artists) == 1
    end

    test "returns correct JSON structure", %{conn: conn} do
      conn = get(conn, ~p"/api/artists")
      assert %{"data" => [artist]} = json_response(conn, 200)
      assert artist["slug"] == "test-artist"
      assert artist["name"] == "Test Artist"
      assert artist["initial"] == "TA"
      assert artist["role"] == "Painter"
      assert artist["bio"] == "A test artist bio"
      assert artist["image"] == "assets/test_artist.jpg"
    end
  end

  describe "GET /api/artists/:slug" do
    test "returns an artist by slug", %{conn: conn} do
      conn = get(conn, ~p"/api/artists/test-artist")
      assert %{"data" => artist} = json_response(conn, 200)
      assert artist["name"] == "Test Artist"
    end

    test "returns 404 for nonexistent slug", %{conn: conn} do
      conn = get(conn, ~p"/api/artists/does-not-exist")
      assert %{"error" => "Artist not found"} = json_response(conn, 404)
    end
  end
end
