# Script for populating the database. You can run it as:
#
#     mix run priv/repo/seeds.exs

alias WseApi.Repo
alias WseApi.Catalog.Product
alias WseApi.Artists.Artist
alias WseApi.Events.Event
alias WseApi.Faqs.Faq
alias WseApi.Shows.Show
alias WseApi.Galleries.GalleryMonth

# ── Products (27) ──────────────────────────────────────────────────────────────

products = [
  %{slug: "from-hart-st", name: "From Hart St", category: "prints", price_cents: 4500, image_key: "67edff_0f52016fc4b440afa03dbeeed574bcc3.jpg", description: "Premium art print from the Hart St series capturing Brooklyn street energy."},
  %{slug: "masking", name: "Masking", category: "prints", price_cents: 4500, image_key: "67edff_1f5b4366be164935bf6d9ecdd5e122fe.jpg", description: "Exploration of identity through layered imagery and hidden faces."},
  %{slug: "home-no-8", name: "Home No.8", category: "prints", price_cents: 4500, image_key: "67edff_222520ce6f2e4f29a6de96e6eb1711a7.jpg", description: "Part of the Home series exploring the meaning of belonging."},
  %{slug: "love-akki", name: "Love Akki", category: "originals", price_cents: 25000, image_key: "67edff_234f8c61d0da46968e5a1c8947075fa8.jpg", description: "Original one-of-one piece by Love Akki exploring mixed-media storytelling."},
  %{slug: "escape", name: "Escape?", category: "originals", price_cents: 30000, image_key: "67edff_2a981e86c3664f7da7f80fa4612f2356.jpg", description: "Original artwork questioning the boundaries of freedom and confinement."},
  %{slug: "blue-boogie", name: "Blue Boogie", category: "originals", price_cents: 27500, image_key: "67edff_326963f3396b46f191b200142fdec831.jpg", description: "Vibrant original celebrating rhythm, color, and movement."},
  %{slug: "ephemeral", name: "Ephemeral", category: "originals", price_cents: 32000, image_key: "67edff_32fe06e8b39742318ac4888d2c283a87.jpg", description: "Capturing the fleeting nature of moments through bold abstraction."},
  %{slug: "upcycled-pants", name: "WSE Upcycled Pants", category: "upcycled", price_cents: 8500, image_key: "67edff_36ff4ba25e8e4c6bb06bf7f0ffb24cf9.jpg", description: "Hand-reworked pants with custom WSE detailing and patchwork."},
  %{slug: "upcycled-jeans", name: "WSE Upcycled Jeans", category: "upcycled", price_cents: 9000, image_key: "67edff_3f9307b81cb545f99069dfe6537157e5.jpg", description: "Sustainably upcycled denim with hand-painted WSE artwork."},
  %{slug: "upcycled-sweater", name: "WSE Upcycled Sweater", category: "upcycled", price_cents: 9500, image_key: "67edff_4073025a75c54634ad98563b6d6d3eab.jpg", description: "Nike Tech sweater reworked with custom WSE embroidery and detailing."},
  %{slug: "tie-dye-1", name: "MLSC Tie-Dye Shirt", category: "tie-dye", price_cents: 5500, image_key: "67edff_4d7d56cd38854cdabab62a276e10b85c.jpg", description: "Hand-dyed with love by MLSC. Every piece is unique."},
  %{slug: "tie-dye-2", name: "MLSC Tie-Dye Crop", category: "tie-dye", price_cents: 5000, image_key: "67edff_4fb56c570e35498eb87f9ccd494b5d62.jpg", description: "Cropped tie-dye top hand-crafted by MLSC with one-of-one patterns."},
  %{slug: "wse-jersey", name: "WSE Jersey", category: "capsules", price_cents: 6500, image_key: "67edff_5998f0fc196f4483abac644975816673.jpg", description: "Official WSE crew jersey representing the collective."},
  %{slug: "wse-gloves", name: "WSE Gloves", category: "capsules", price_cents: 3000, image_key: "67edff_5bc387a57da74d998dace19e7fa35afc.jpg", description: "Custom WSE gloves with embroidered logo detailing."},
  %{slug: "gretnss-hats", name: "GRETNSS Hats", category: "capsules", price_cents: 3500, image_key: "67edff_61695b815db44aa09cb6bbc7e1f69b0f.jpg", description: "Structured cap with embroidered GRETNSS branding."},
  %{slug: "xuanwu", name: "Xuanwu", category: "originals", price_cents: 40000, image_key: "67edff_637be3dcc1e14893a2a1f386632f0309.jpg", description: "Large-scale original inspired by the mythological Black Tortoise."},
  %{slug: "comets", name: "Comets", category: "prints", price_cents: 4500, image_key: "67edff_63b64ca6e04b477f814551509536c25e.jpg", description: "Celestial print capturing cosmic energy and movement."},
  %{slug: "mountain-view", name: "Mountain View I", category: "prints", price_cents: 4500, image_key: "67edff_651e2198c7e84e06bd99bf94dcdebdd5.jpg", description: "Serene landscape print evoking peaceful mountain vistas."},
  %{slug: "farewell", name: "Farewell", category: "originals", price_cents: 35000, image_key: "67edff_6889b7238b114981bbb519cabcb6ea97.jpg", description: "A meditation on departure and the beauty of letting go."},
  %{slug: "theias-wings", name: "Theia's Wings", category: "originals", price_cents: 38000, image_key: "67edff_74b47d1aa7f14e7eb1828e217f1d1e88.jpg", description: "Named for the Greek Titan of sight and heavenly light."},
  %{slug: "droplet", name: "Droplet I", category: "prints", price_cents: 4500, image_key: "67edff_7b60120021364c0b90f21cfc0056b3fc.jpg", description: "Minimalist print exploring water, form, and negative space."},
  %{slug: "bag-policy", name: "Bag Policy", category: "prints", price_cents: 4500, image_key: "67edff_7df219564695465b8f29ba6bee67fef7.jpg", description: "Bold graphic print making a statement on consumer culture."},
  %{slug: "21-hours", name: "21 Hours Wishes Print", category: "prints", price_cents: 4500, image_key: "67edff_8bc80441ce97493599d1162941aec861.jpg", description: "Commemorative print from the 21 Hours Wishes marathon session."},
  %{slug: "jia", name: "Jia", category: "originals", price_cents: 28000, image_key: "67edff_9205788218bd4e3096fd7b42706df9e5.jpg", description: "Original work exploring cross-cultural identity and home."},
  %{slug: "cact-h2o", name: "CACT H2O / CACT FYE", category: "originals", price_cents: 29000, image_key: "67edff_95afec738c504f57be190b2e9ede7563.jpg", description: "Diptych exploring elemental contrasts — water and fire."},
  %{slug: "unititled", name: "Unititled", category: "originals", price_cents: 26000, image_key: "67edff_9a0b23ada8024c1e82f49306742ae0bc.jpg", description: "Intentionally untitled — letting the art speak for itself."},
  %{slug: "laoquans-death", name: "Laoquan's Death", category: "originals", price_cents: 45000, image_key: "67edff_a28de3c2fa3e4538924f2d0f33cf31e1.jpg", description: "Powerful narrative piece exploring mythology and mortality."}
]

for attrs <- products do
  %Product{}
  |> Product.changeset(attrs)
  |> Repo.insert!()
end

IO.puts("Seeded #{length(products)} products")

# ── Artists (8) ────────────────────────────────────────────────────────────────

artists = [
  %{slug: "prince-palace", name: "Prince Palace", initial: "PP", role: "Founder & Curator", bio: "Visionary behind Wholesome Era. Curator, connector, and creative director bringing Brooklyn's art community together.", image_key: "67edff_f730c362c15b4d74a38c4617f32110d9.jpg"},
  %{slug: "love-akki", name: "Love Akki", initial: "LA", role: "Visual Artist", bio: "Mixed-media artist exploring identity, heritage, and the stories objects carry.", image_key: "67edff_f77058ef15a94de2b5ff5239f0f10bc4.jpg"},
  %{slug: "jia", name: "Jia", initial: "J", role: "Painter", bio: "Cross-cultural narratives rendered in vivid color and emotional depth.", image_key: "67edff_f74b153d52564389a997f7d3c36238ec.jpg"},
  %{slug: "theia", name: "Theia", initial: "T", role: "Multimedia Artist", bio: "Named for the Titan of sight. Works across painting, sculpture, and digital media.", image_key: "67edff_f3df6e79b8b74f9a85327ebda0f5c6d5.jpg"},
  %{slug: "gretnss", name: "GRETNSS", initial: "G", role: "Designer & Artist", bio: "Fashion-forward design meets fine art. Creator of wearable statements.", image_key: "67edff_f2d1a331c62a4e73a111dd86868ba2c4.jpg"},
  %{slug: "mlsc", name: "MLSC", initial: "M", role: "Textile Artist", bio: "Master of tie-dye and textile arts. Every piece is a unique expression of color and craft.", image_key: "67edff_f0a233d8dcab4aeba83a7ed30978aee3.jpg"},
  %{slug: "hart-st", name: "Hart St", initial: "HS", role: "Printmaker", bio: "Brooklyn street energy captured in bold prints and graphic works.", image_key: "67edff_eee11bec57844ef8aa79cb827198ab1b.jpg"},
  %{slug: "ephemeral", name: "Ephemeral", initial: "E", role: "Visual Artist", bio: "Capturing fleeting moments in permanent form. Abstraction as emotional archaeology.", image_key: "67edff_ea6d9e531b6446aca41971ea814cc1c7.jpg"}
]

for attrs <- artists do
  %Artist{}
  |> Artist.changeset(attrs)
  |> Repo.insert!()
end

IO.puts("Seeded #{length(artists)} artists")

# ── Events (7) ─────────────────────────────────────────────────────────────────

events = [
  %{sort_order: 1, title: "SUNNIER DAYS AHEAD", date: "2025", tag: "Exhibition", description: "The most meaningful show — 50 artists curated by Prince Palace in just 21 days. A celebration of community and creative urgency."},
  %{sort_order: 2, title: "WE3 ART SHOW", date: "2024", tag: "Exhibition", description: "Third edition of the Wholesome Era group show. Bigger walls, deeper conversations."},
  %{sort_order: 3, title: "ART INTELLEGIENCE", date: "2024", tag: "Series", description: "Show series examining the intersection of art and intelligence in the age of AI."},
  %{sort_order: 4, title: "WHOLESOME HOLIDAYZ", date: "2023", tag: "Event", description: "Seasonal celebration bringing the crew together for art, music, and community."},
  %{sort_order: 5, title: "WE2", date: "2023", tag: "Exhibition", description: "Second edition. Growing the family and expanding what Wholesome Era means."},
  %{sort_order: 6, title: "21 HOURS WISHES", date: "2023", tag: "Project", description: "A marathon creative session — 21 hours of non-stop art-making that became legendary."},
  %{sort_order: 7, title: "WHOLESOME ERA 1", date: "2022", tag: "Exhibition", description: "Where it all began. The first Wholesome Era show that started the movement."}
]

for attrs <- events do
  %Event{}
  |> Event.changeset(attrs)
  |> Repo.insert!()
end

IO.puts("Seeded #{length(events)} events")

# ── FAQs (7) ───────────────────────────────────────────────────────────────────

faqs = [
  %{sort_order: 1, question: "What is Wholesome Era?", answer: "A Brooklyn-based creative collective — a family of artists from diverse global backgrounds united by one belief: No clout. No hierarchy. Only Art."},
  %{sort_order: 2, question: "How are art prints made?", answer: "Premium archival prints on museum-quality paper with pigment-based inks. Each print is inspected and signed by the artist."},
  %{sort_order: 3, question: "What does 'upcycled' mean?", answer: "We take pre-existing garments and rework them by hand with custom WSE detailing, painting, and patchwork. Sustainable fashion that's truly one-of-one."},
  %{sort_order: 4, question: "Do you ship internationally?", answer: "Yes! We ship worldwide. Shipping times vary by location. See our shipping page for full details and rates."},
  %{sort_order: 5, question: "Can I return an item?", answer: "Original artworks and 1-of-1 pieces are final sale. Prints and apparel can be returned within 14 days unworn/undamaged. See our store policy for details."},
  %{sort_order: 6, question: "How can I join the collective?", answer: "Wholesome Era is a family, not a company. We grow organically through genuine creative connection. Come to a show, make art, be part of the conversation."},
  %{sort_order: 7, question: "Do you take commissions?", answer: "Individual artists may take commissions. Reach out via Instagram @wsecrew or email wholesomeera.us@gmail.com to inquire."}
]

for attrs <- faqs do
  %Faq{}
  |> Faq.changeset(attrs)
  |> Repo.insert!()
end

IO.puts("Seeded #{length(faqs)} FAQs")

# ── Gallery Months (2) ────────────────────────────────────────────────────────

gallery_months = [
  %{
    slug: "january-2025",
    title: "Monthly Gallery 1/2025",
    month: 1,
    year: 2025,
    images: Jason.encode!([
      "assets/67edff_01d2bed99c2a4330bdf80cf236ec0dda.jpg",
      "assets/67edff_05d4c2a1233d41438da83f74e1206813.jpg",
      "assets/67edff_07be06a96cd04136b33406e81ecf2db2.jpg",
      "assets/67edff_0a81e774c2954aa3bc9423db5a1ae07e.jpg",
      "assets/67edff_0bd75daf6b2d44e995a01bc1095566b9.jpg",
      "assets/67edff_0bf67298c8744b44b3b6d19ed42b0d8a.jpg",
      "assets/67edff_11cfa6837e254388b3221e98060135af.jpg",
      "assets/67edff_13092141bc5346699332a8243ff1e523.jpg",
      "assets/67edff_151f6134b7d84551ba7888a4e63b7c9b.jpg",
      "assets/67edff_1884a96164a14f1bb8fcff4fad666126.jpg"
    ])
  },
  %{
    slug: "february-2025",
    title: "Monthly Gallery 2-10/2025",
    month: 2,
    year: 2025,
    images: Jason.encode!([
      "assets/67edff_1aecc37fe4bd4e8a8696fda2ef968f7c.jpg",
      "assets/67edff_1e21af4e97db41e78430b6d7ae305b1b.jpg",
      "assets/67edff_20c8e85b07954b4b9c35a86e71fba69a.jpg",
      "assets/67edff_271ce681ec36455daa219f55734b4e3d.jpg",
      "assets/67edff_287a1632bb0d4908a43f9f309b0fcaf9.jpg",
      "assets/67edff_2a2dbc5c6bf843c5944eb3a52b1612c5.jpg",
      "assets/67edff_2b832cc457d44646a1a948f6239efa1b.jpg",
      "assets/67edff_2dfda4dea16a45f8a512087c9ed43558.jpg",
      "assets/67edff_2f281f059506459ebac2e9362e01e57c.jpg",
      "assets/67edff_36b527d0ea6548bd8686b7a9de081678.jpg"
    ])
  }
]

for attrs <- gallery_months do
  %GalleryMonth{}
  |> GalleryMonth.changeset(attrs)
  |> Repo.insert!()
end

IO.puts("Seeded #{length(gallery_months)} gallery months")

# ── Shows (7) ─────────────────────────────────────────────────────────────────

shows = [
  %{
    slug: "wholesome-era",
    title: "WHOLESOME ERA 1",
    date: "2022",
    description: "Where it all began. The first unconventional group art show, rejecting the white-wall gallery format forever.",
    tag: "Exhibition",
    hero_image: "67edff_d00a4775c7374acb8b1810589393daf1.jpg",
    gallery_images: Jason.encode!(["assets/67edff_01d2bed99c2a4330bdf80cf236ec0dda.jpg", "assets/67edff_07be06a96cd04136b33406e81ecf2db2.jpg", "assets/67edff_0a81e774c2954aa3bc9423db5a1ae07e.jpg"]),
    artists: Jason.encode!(["Prince Palace", "Love Akki", "Hart St", "Ephemeral"])
  },
  %{
    slug: "we2",
    title: "WE2",
    date: "2023",
    description: "Second edition. Growing the family. More artists, more mediums, same anti-hierarchy energy.",
    tag: "Exhibition",
    hero_image: "67edff_b48936e957ca47bfbb1f56346729ca5b.jpg",
    gallery_images: Jason.encode!(["assets/67edff_0bd75daf6b2d44e995a01bc1095566b9.jpg", "assets/67edff_0bf67298c8744b44b3b6d19ed42b0d8a.jpg", "assets/67edff_11cfa6837e254388b3221e98060135af.jpg", "assets/67edff_13092141bc5346699332a8243ff1e523.jpg"]),
    artists: Jason.encode!(["Prince Palace", "Love Akki", "Jia", "Theia", "GRETNSS", "MLSC"])
  },
  %{
    slug: "21-hours-wishes",
    title: "21 HOURS WISHES",
    date: "2023",
    description: "A marathon creative session — 21 hours of non-stop art-making, wishing, and building.",
    tag: "Project",
    hero_image: "67edff_8bc80441ce97493599d1162941aec861.jpg",
    gallery_images: Jason.encode!(["assets/67edff_151f6134b7d84551ba7888a4e63b7c9b.jpg", "assets/67edff_1884a96164a14f1bb8fcff4fad666126.jpg", "assets/67edff_1aecc37fe4bd4e8a8696fda2ef968f7c.jpg"]),
    artists: Jason.encode!(["Prince Palace", "Love Akki", "Hart St", "MLSC", "Ephemeral"])
  },
  %{
    slug: "wholesome-holidayz",
    title: "WHOLESOME HOLIDAYZ",
    date: "2023",
    description: "Seasonal celebration bringing the crew together. Art, music, and community for the holidays.",
    tag: "Event",
    hero_image: "67edff_da3bd8f4a0864906ae83d26387a5763e.jpg",
    gallery_images: Jason.encode!(["assets/67edff_1e21af4e97db41e78430b6d7ae305b1b.jpg", "assets/67edff_20c8e85b07954b4b9c35a86e71fba69a.jpg", "assets/67edff_271ce681ec36455daa219f55734b4e3d.jpg"]),
    artists: Jason.encode!(["Prince Palace", "GRETNSS", "MLSC", "Jia"])
  },
  %{
    slug: "art-intelligence",
    title: "ART INTELLEGIENCE",
    date: "2024",
    description: "Show series examining the intersection of art and intelligence — human creativity in the age of AI.",
    tag: "Series",
    hero_image: "67edff_e22b6588ab4847fabfa00d33f94b707b.jpg",
    gallery_images: Jason.encode!(["assets/67edff_287a1632bb0d4908a43f9f309b0fcaf9.jpg", "assets/67edff_2a2dbc5c6bf843c5944eb3a52b1612c5.jpg", "assets/67edff_2b832cc457d44646a1a948f6239efa1b.jpg", "assets/67edff_2dfda4dea16a45f8a512087c9ed43558.jpg"]),
    artists: Jason.encode!(["Prince Palace", "Theia", "Love Akki", "Ephemeral"])
  },
  %{
    slug: "we3-art-show",
    title: "WE3 ART SHOW",
    date: "2024",
    description: "Third edition of the Wholesome Era group show. Multi-medium, anti-white-wall, community-first.",
    tag: "Exhibition",
    hero_image: "67edff_c48231859e514116ab4d83cc171c5ccd.jpg",
    gallery_images: Jason.encode!(["assets/67edff_2f281f059506459ebac2e9362e01e57c.jpg", "assets/67edff_36b527d0ea6548bd8686b7a9de081678.jpg", "assets/67edff_3bb9414550e84dc5bbaf7744bfdd98fc.jpg", "assets/67edff_429ce5577b2b4ff6aaa23beaedc2e983.jpg"]),
    artists: Jason.encode!(["Prince Palace", "Love Akki", "Jia", "Theia", "GRETNSS", "Hart St", "MLSC", "Ephemeral"])
  },
  %{
    slug: "sunnier-days-ahead",
    title: "SUNNIER DAYS AHEAD",
    date: "2025",
    description: "The most meaningful show — 50 artists curated by Prince Palace in just 21 days. Art pieces arrived day-of. Pure creative spontaneity.",
    tag: "Exhibition",
    hero_image: "67edff_05d4c2a1233d41438da83f74e1206813.jpg",
    gallery_images: Jason.encode!(["assets/67edff_429e2df38b124e6fb87ff54b70a53229.jpg", "assets/67edff_4b0251fe20aa4fae92051e7d11f6813a.jpg", "assets/67edff_51b9d908e230464eba4b90cd193438d5.jpg", "assets/67edff_537172fbba884f4f86307d3780a64475.jpg", "assets/67edff_577e618171a14730824aed86a60e569a.jpg"]),
    artists: Jason.encode!(["Prince Palace", "Love Akki", "Jia", "Theia", "GRETNSS", "Hart St", "MLSC", "Ephemeral"])
  }
]

for attrs <- shows do
  %Show{}
  |> Show.changeset(attrs)
  |> Repo.insert!()
end

IO.puts("Seeded #{length(shows)} shows")
