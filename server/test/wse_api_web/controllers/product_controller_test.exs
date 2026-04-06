defmodule WseApiWeb.ProductControllerTest do
  use WseApiWeb.ConnCase

  alias WseApi.Repo
  alias WseApi.Catalog.Product

  setup do
    Repo.insert!(%Product{
      name: "Test Print",
      slug: "test-print",
      category: "prints",
      price_cents: 4500,
      image_key: "test_print.jpg",
      description: "A test print"
    })

    Repo.insert!(%Product{
      name: "Test Original",
      slug: "test-original",
      category: "originals",
      price_cents: 25000,
      image_key: "test_original.jpg",
      description: "A test original"
    })

    :ok
  end

  describe "GET /api/products" do
    test "returns all products", %{conn: conn} do
      conn = get(conn, ~p"/api/products")
      assert %{"data" => products} = json_response(conn, 200)
      assert length(products) == 2
    end

    test "filters products by category", %{conn: conn} do
      conn = get(conn, ~p"/api/products?category=prints")
      assert %{"data" => products} = json_response(conn, 200)
      assert length(products) == 1
      assert hd(products)["category"] == "prints"
    end

    test "returns correct JSON structure", %{conn: conn} do
      conn = get(conn, ~p"/api/products")
      assert %{"data" => [product | _]} = json_response(conn, 200)
      assert Map.has_key?(product, "id")
      assert Map.has_key?(product, "slug")
      assert Map.has_key?(product, "name")
      assert Map.has_key?(product, "category")
      assert Map.has_key?(product, "price")
      assert Map.has_key?(product, "price_cents")
      assert Map.has_key?(product, "image")
      assert Map.has_key?(product, "description")
    end
  end

  describe "GET /api/products/:slug" do
    test "returns a product by slug", %{conn: conn} do
      conn = get(conn, ~p"/api/products/test-print")
      assert %{"data" => product} = json_response(conn, 200)
      assert product["slug"] == "test-print"
      assert product["name"] == "Test Print"
      assert product["price"] == "$45"
      assert product["price_cents"] == 4500
      assert product["image"] == "assets/test_print.jpg"
    end

    test "returns 404 for nonexistent slug", %{conn: conn} do
      conn = get(conn, ~p"/api/products/does-not-exist")
      assert %{"error" => "Product not found"} = json_response(conn, 404)
    end
  end
end
