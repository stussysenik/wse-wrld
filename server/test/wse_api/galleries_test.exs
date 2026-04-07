defmodule WseApi.GalleriesTest do
  use WseApi.DataCase

  alias WseApi.Galleries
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

  describe "list_gallery_months/0" do
    test "returns all gallery months ordered by year desc, month desc" do
      gallery_months = Galleries.list_gallery_months()
      assert length(gallery_months) == 2
      assert hd(gallery_months).slug == "february-2025"
    end
  end

  describe "get_gallery_month_by_slug!/1" do
    test "returns the gallery month for an existing slug" do
      gallery_month = Galleries.get_gallery_month_by_slug!("january-2025")
      assert gallery_month.title == "Monthly Gallery 1/2025"
      assert gallery_month.month == 1
      assert gallery_month.year == 2025
    end

    test "raises for a missing slug" do
      assert_raise Ecto.NoResultsError, fn ->
        Galleries.get_gallery_month_by_slug!("nonexistent")
      end
    end
  end

  describe "create_gallery_month/1" do
    test "creates a gallery month with valid attrs" do
      attrs = %{
        slug: "march-2025",
        title: "Monthly Gallery 3/2025",
        month: 3,
        year: 2025,
        images: Jason.encode!(["assets/img5.jpg"])
      }

      assert {:ok, gallery_month} = Galleries.create_gallery_month(attrs)
      assert gallery_month.slug == "march-2025"
      assert gallery_month.month == 3
    end

    test "returns error for missing required fields" do
      assert {:error, changeset} = Galleries.create_gallery_month(%{})
      assert %{slug: ["can't be blank"]} = errors_on(changeset)
    end

    test "returns error for duplicate slug" do
      attrs = %{slug: "january-2025", title: "Dup", month: 1, year: 2025}
      assert {:error, changeset} = Galleries.create_gallery_month(attrs)
      assert %{slug: ["has already been taken"]} = errors_on(changeset)
    end
  end

  describe "update_gallery_month/2" do
    test "updates a gallery month" do
      gallery_month = Galleries.get_gallery_month_by_slug!("january-2025")
      assert {:ok, updated} = Galleries.update_gallery_month(gallery_month, %{title: "Updated"})
      assert updated.title == "Updated"
    end
  end

  describe "delete_gallery_month/1" do
    test "deletes a gallery month" do
      gallery_month = Galleries.get_gallery_month_by_slug!("january-2025")
      assert {:ok, _} = Galleries.delete_gallery_month(gallery_month)
      assert_raise Ecto.NoResultsError, fn ->
        Galleries.get_gallery_month_by_slug!("january-2025")
      end
    end
  end
end
