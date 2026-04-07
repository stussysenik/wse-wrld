defmodule WseApiWeb.GalleryMonthControllerTest do
  use WseApiWeb.ConnCase

  alias WseApi.Repo
  alias WseApi.Galleries.GalleryMonth

  setup do
    Repo.insert!(%GalleryMonth{
      slug: "january-2025",
      title: "Monthly Gallery 1/2025",
      month: 1,
      year: 2025,
      images: Jason.encode!(["assets/img1.jpg", "assets/img2.jpg"])
    })

    Repo.insert!(%GalleryMonth{
      slug: "february-2025",
      title: "Monthly Gallery 2/2025",
      month: 2,
      year: 2025,
      images: Jason.encode!(["assets/img3.jpg", "assets/img4.jpg"])
    })

    :ok
  end

  describe "GET /api/galleries" do
    test "returns all gallery months", %{conn: conn} do
      conn = get(conn, ~p"/api/galleries")
      assert %{"data" => galleries} = json_response(conn, 200)
      assert length(galleries) == 2
    end

    test "returns gallery months in correct order (newest first)", %{conn: conn} do
      conn = get(conn, ~p"/api/galleries")
      assert %{"data" => [first | _]} = json_response(conn, 200)
      assert first["slug"] == "february-2025"
    end

    test "returns correct JSON structure", %{conn: conn} do
      conn = get(conn, ~p"/api/galleries")
      assert %{"data" => [gallery | _]} = json_response(conn, 200)
      assert Map.has_key?(gallery, "id")
      assert Map.has_key?(gallery, "slug")
      assert Map.has_key?(gallery, "title")
      assert Map.has_key?(gallery, "month")
      assert Map.has_key?(gallery, "year")
      assert Map.has_key?(gallery, "images")
      assert is_list(gallery["images"])
    end
  end

  describe "GET /api/galleries/:slug" do
    test "returns a gallery month by slug", %{conn: conn} do
      conn = get(conn, ~p"/api/galleries/january-2025")
      assert %{"data" => gallery} = json_response(conn, 200)
      assert gallery["slug"] == "january-2025"
      assert gallery["title"] == "Monthly Gallery 1/2025"
      assert gallery["month"] == 1
      assert gallery["year"] == 2025
      assert gallery["images"] == ["assets/img1.jpg", "assets/img2.jpg"]
    end

    test "returns 404 for nonexistent slug", %{conn: conn} do
      conn = get(conn, ~p"/api/galleries/does-not-exist")
      assert %{"error" => "Gallery not found"} = json_response(conn, 404)
    end
  end
end
