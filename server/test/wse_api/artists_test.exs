defmodule WseApi.ArtistsTest do
  use WseApi.DataCase

  alias WseApi.Artists
  alias WseApi.Artists.Artist

  setup do
    Repo.insert!(%Artist{
      name: "Zara",
      slug: "zara",
      initial: "Z",
      role: "Painter",
      bio: "Test artist",
      image_key: "zara.jpg"
    })

    Repo.insert!(%Artist{
      name: "Alpha",
      slug: "alpha",
      initial: "A",
      role: "Sculptor",
      bio: "Another test artist",
      image_key: "alpha.jpg"
    })

    :ok
  end

  describe "list_artists/0" do
    test "returns all artists ordered by name" do
      artists = Artists.list_artists()
      assert length(artists) == 2
      assert hd(artists).name == "Alpha"
    end
  end

  describe "get_artist/1" do
    test "returns {:ok, artist} for existing slug" do
      assert {:ok, artist} = Artists.get_artist("zara")
      assert artist.name == "Zara"
    end

    test "returns {:error, :not_found} for missing slug" do
      assert {:error, :not_found} = Artists.get_artist("missing")
    end
  end
end
