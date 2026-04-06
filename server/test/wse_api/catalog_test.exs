defmodule WseApi.CatalogTest do
  use WseApi.DataCase

  alias WseApi.Catalog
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
      name: "Alpha Original",
      slug: "alpha-original",
      category: "originals",
      price_cents: 25000,
      image_key: "test_original.jpg",
      description: "A test original"
    })

    :ok
  end

  describe "list_products/0" do
    test "returns all products ordered by name" do
      products = Catalog.list_products()
      assert length(products) == 2
      assert hd(products).name == "Alpha Original"
    end
  end

  describe "list_products/1" do
    test "filters products by category" do
      products = Catalog.list_products("prints")
      assert length(products) == 1
      assert hd(products).slug == "test-print"
    end

    test "returns empty list for unknown category" do
      products = Catalog.list_products("nonexistent")
      assert products == []
    end
  end

  describe "get_product/1" do
    test "returns {:ok, product} for existing slug" do
      assert {:ok, product} = Catalog.get_product("test-print")
      assert product.name == "Test Print"
    end

    test "returns {:error, :not_found} for missing slug" do
      assert {:error, :not_found} = Catalog.get_product("does-not-exist")
    end
  end
end
