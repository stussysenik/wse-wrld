defmodule WseApiWeb.Router do
  use WseApiWeb, :router

  pipeline :api do
    plug :accepts, ["json"]
  end

  scope "/api", WseApiWeb do
    pipe_through :api

    resources "/products", ProductController, only: [:index, :show, :create, :update, :delete], param: "slug"
    resources "/artists", ArtistController, only: [:index, :show, :create, :update, :delete], param: "slug"
    resources "/events", EventController, only: [:index, :create, :update, :delete]
    resources "/faqs", FaqController, only: [:index, :create, :update, :delete]
    get "/gallery", GalleryController, :index
    get "/health", HealthController, :index
  end
end
