defmodule WseApi.ShowsTest do
  use WseApi.DataCase

  alias WseApi.Shows
  alias WseApi.Shows.Show

  setup do
    Repo.insert!(%Show{
      slug: "show-alpha",
      title: "Show Alpha",
      date: "2024",
      description: "First test show",
      tag: "Exhibition",
      hero_image: "alpha.jpg",
      gallery_images: Jason.encode!(["assets/img1.jpg", "assets/img2.jpg"]),
      artists: Jason.encode!(["Artist A", "Artist B"])
    })

    Repo.insert!(%Show{
      slug: "show-beta",
      title: "Show Beta",
      date: "2025",
      description: "Second test show",
      tag: "Series",
      hero_image: "beta.jpg",
      gallery_images: Jason.encode!(["assets/img3.jpg"]),
      artists: Jason.encode!(["Artist C"])
    })

    :ok
  end

  describe "list_shows/0" do
    test "returns all shows ordered by date descending" do
      shows = Shows.list_shows()
      assert length(shows) == 2
      assert hd(shows).date == "2025"
    end
  end

  describe "get_show_by_slug!/1" do
    test "returns the show for an existing slug" do
      show = Shows.get_show_by_slug!("show-alpha")
      assert show.title == "Show Alpha"
    end

    test "raises for a nonexistent slug" do
      assert_raise Ecto.NoResultsError, fn ->
        Shows.get_show_by_slug!("nonexistent")
      end
    end
  end

  describe "get_show/1" do
    test "returns {:ok, show} for an existing slug" do
      assert {:ok, show} = Shows.get_show("show-alpha")
      assert show.title == "Show Alpha"
    end

    test "returns {:error, :not_found} for a missing slug" do
      assert {:error, :not_found} = Shows.get_show("missing")
    end
  end

  describe "create_show/1" do
    test "creates a show with valid attrs" do
      attrs = %{
        slug: "new-show",
        title: "New Show",
        date: "2026",
        description: "A brand new show",
        tag: "Event",
        hero_image: "new.jpg"
      }

      assert {:ok, show} = Shows.create_show(attrs)
      assert show.slug == "new-show"
      assert show.title == "New Show"
    end

    test "fails without required fields" do
      assert {:error, changeset} = Shows.create_show(%{})
      assert %{slug: _, title: _, date: _} = errors_on(changeset)
    end

    test "fails with duplicate slug" do
      attrs = %{slug: "show-alpha", title: "Duplicate", date: "2024"}
      assert {:error, changeset} = Shows.create_show(attrs)
      assert %{slug: ["has already been taken"]} = errors_on(changeset)
    end
  end

  describe "update_show/2" do
    test "updates a show with valid attrs" do
      show = Shows.get_show_by_slug!("show-alpha")
      assert {:ok, updated} = Shows.update_show(show, %{title: "Updated Alpha"})
      assert updated.title == "Updated Alpha"
    end
  end

  describe "delete_show/1" do
    test "deletes a show" do
      show = Shows.get_show_by_slug!("show-alpha")
      assert {:ok, _} = Shows.delete_show(show)
      assert {:error, :not_found} = Shows.get_show("show-alpha")
    end
  end
end
