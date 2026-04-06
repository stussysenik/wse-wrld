defmodule WseApiWeb.Router do
  use WseApiWeb, :router

  pipeline :api do
    plug :accepts, ["json"]
  end

  scope "/api", WseApiWeb do
    pipe_through :api

    resources "/products", ProductController, only: [:index, :show], param: "slug"
    resources "/artists", ArtistController, only: [:index, :show], param: "slug"
    resources "/events", EventController, only: [:index]
    resources "/faqs", FaqController, only: [:index]
    get "/gallery", GalleryController, :index
    get "/health", HealthController, :index
  end
end
