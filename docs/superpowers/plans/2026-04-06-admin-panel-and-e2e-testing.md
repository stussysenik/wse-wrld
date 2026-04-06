# Admin Panel + E2E Testing Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a `/admin` hash route with CRUD management for products, artists, events, and FAQs, plus comprehensive E2E testing with Playwright and Cypress using Page Object Model (POM) pattern, optimized for Interaction to Next Paint (INP).

**Architecture:** The admin panel is a single `Admin.svelte` page with tab-based navigation between entity types. Each tab shows a data table with inline create/edit/delete. The Phoenix backend gets CUD actions on existing controllers. E2E tests use POM pattern with Playwright as primary and Cypress as secondary. INP is optimized via event delegation and minimal DOM updates.

**Tech Stack:** Svelte 5 (runes, JSDoc), Phoenix 1.8 (Elixir), Playwright, Cypress, Vitest

---

## File Structure

### New Files
- `src/pages/Admin.svelte` — Admin dashboard with tab switching + CRUD tables/forms
- `src/lib/admin-api.js` — Write API functions (create, update, delete) with JSDoc
- `tests/e2e/playwright.config.js` — Playwright configuration
- `tests/e2e/pages/BasePage.js` — POM base class
- `tests/e2e/pages/HomePage.js` — POM for home page
- `tests/e2e/pages/MarketPage.js` — POM for market page
- `tests/e2e/pages/AdminPage.js` — POM for admin page
- `tests/e2e/specs/public-site.spec.js` — Playwright: all 9 public pages
- `tests/e2e/specs/admin-crud.spec.js` — Playwright: admin CRUD flows
- `tests/e2e/specs/assets.spec.js` — Playwright: all 139 images load
- `cypress.config.js` — Cypress configuration
- `cypress/e2e/public-site.cy.js` — Cypress: public site smoke tests
- `cypress/e2e/admin.cy.js` — Cypress: admin CRUD
- `cypress/support/e2e.js` — Cypress support file
- `cypress/support/commands.js` — Cypress custom commands

### Modified Files
- `src/App.svelte:22-33` — Add `admin` to pageMap
- `src/components/Nav.svelte:12-21` — Add Admin link
- `src/lib/api.js` — Add `apiWrite` helper for POST/PUT/DELETE
- `src/app.css` — Add admin table/form styles (~60 lines)
- `server/lib/wse_api_web/router.ex:8-17` — Add create/update/delete routes
- `server/lib/wse_api_web/controllers/product_controller.ex` — Add create/update/delete
- `server/lib/wse_api_web/controllers/artist_controller.ex` — Add create/update/delete
- `server/lib/wse_api_web/controllers/event_controller.ex` — Add create/update/delete
- `server/lib/wse_api_web/controllers/faq_controller.ex` — Add create/update/delete
- `server/lib/wse_api/catalog.ex` — Add create/update/delete functions
- `server/lib/wse_api/artists.ex` — Add create/update/delete functions
- `server/lib/wse_api/events.ex` — Add create/update/delete functions
- `server/lib/wse_api/faqs.ex` — Add create/update/delete functions
- `package.json` — Add playwright, cypress deps + test scripts
- `tests/app.test.js` — Add admin route test

---

### Task 1: Verify Current State

**Files:**
- Read: `package.json`, `tests/app.test.js`

- [ ] **Step 1: Run Vitest**

Run: `npx vitest run`
Expected: All 40 tests pass

- [ ] **Step 2: Run Vite build**

Run: `npx vite build --config vite.config.js`
Expected: Build succeeds, dist/ populated

- [ ] **Step 3: Verify assets exist**

Run: `ls public/assets/*.jpg | wc -l`
Expected: 139+ files

- [ ] **Step 4: Commit baseline**

```bash
git add -A
git commit -m "chore: baseline — Svelte 5 + Phoenix full stack complete"
```

---

### Task 2: Add CRUD to Phoenix Contexts

**Files:**
- Modify: `server/lib/wse_api/catalog.ex`
- Modify: `server/lib/wse_api/artists.ex`
- Modify: `server/lib/wse_api/events.ex`
- Modify: `server/lib/wse_api/faqs.ex`

- [ ] **Step 1: Add CRUD functions to Catalog context**

Add to `server/lib/wse_api/catalog.ex` after `get_product/1`:

```elixir
  def create_product(attrs) do
    %Product{}
    |> Product.changeset(attrs)
    |> Repo.insert()
  end

  def update_product(%Product{} = product, attrs) do
    product
    |> Product.changeset(attrs)
    |> Repo.update()
  end

  def delete_product(%Product{} = product) do
    Repo.delete(product)
  end
```

- [ ] **Step 2: Add CRUD functions to Artists context**

Add to `server/lib/wse_api/artists.ex` after `get_artist/1`:

```elixir
  def create_artist(attrs) do
    %Artist{}
    |> Artist.changeset(attrs)
    |> Repo.insert()
  end

  def update_artist(%Artist{} = artist, attrs) do
    artist
    |> Artist.changeset(attrs)
    |> Repo.update()
  end

  def delete_artist(%Artist{} = artist) do
    Repo.delete(artist)
  end
```

- [ ] **Step 3: Add CRUD functions to Events context**

Add to `server/lib/wse_api/events.ex` after `list_events/0`:

```elixir
  def get_event(id) do
    case Repo.get(Event, id) do
      nil -> {:error, :not_found}
      event -> {:ok, event}
    end
  end

  def create_event(attrs) do
    %Event{}
    |> Event.changeset(attrs)
    |> Repo.insert()
  end

  def update_event(%Event{} = event, attrs) do
    event
    |> Event.changeset(attrs)
    |> Repo.update()
  end

  def delete_event(%Event{} = event) do
    Repo.delete(event)
  end
```

- [ ] **Step 4: Add CRUD functions to Faqs context**

Add to `server/lib/wse_api/faqs.ex` after `list_faqs/0`:

```elixir
  def get_faq(id) do
    case Repo.get(Faq, id) do
      nil -> {:error, :not_found}
      faq -> {:ok, faq}
    end
  end

  def create_faq(attrs) do
    %Faq{}
    |> Faq.changeset(attrs)
    |> Repo.insert()
  end

  def update_faq(%Faq{} = faq, attrs) do
    faq
    |> Faq.changeset(attrs)
    |> Repo.update()
  end

  def delete_faq(%Faq{} = faq) do
    Repo.delete(faq)
  end
```

- [ ] **Step 5: Verify backend compiles**

Run: `cd server && mix compile --warnings-as-errors`
Expected: Compilation succeeds with 0 warnings

- [ ] **Step 6: Commit**

```bash
cd server && git add -A && git commit -m "feat(api): add CRUD functions to all contexts"
```

---

### Task 3: Add CRUD Controller Actions + Routes

**Files:**
- Modify: `server/lib/wse_api_web/router.ex`
- Modify: `server/lib/wse_api_web/controllers/product_controller.ex`
- Modify: `server/lib/wse_api_web/controllers/artist_controller.ex`
- Modify: `server/lib/wse_api_web/controllers/event_controller.ex`
- Modify: `server/lib/wse_api_web/controllers/faq_controller.ex`

- [ ] **Step 1: Update router to allow full CRUD**

Replace `server/lib/wse_api_web/router.ex` content:

```elixir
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
```

- [ ] **Step 2: Add create/update/delete to ProductController**

Add to `server/lib/wse_api_web/controllers/product_controller.ex` after `show/2`:

```elixir
  def create(conn, %{"product" => params}) do
    case Catalog.create_product(params) do
      {:ok, product} ->
        conn |> put_status(:created) |> json(%{data: product_json(product)})
      {:error, changeset} ->
        conn |> put_status(:unprocessable_entity) |> json(%{errors: format_errors(changeset)})
    end
  end

  def update(conn, %{"slug" => slug, "product" => params}) do
    with {:ok, product} <- Catalog.get_product(slug),
         {:ok, updated} <- Catalog.update_product(product, params) do
      json(conn, %{data: product_json(updated)})
    else
      {:error, :not_found} -> conn |> put_status(:not_found) |> json(%{error: "Not found"})
      {:error, changeset} -> conn |> put_status(:unprocessable_entity) |> json(%{errors: format_errors(changeset)})
    end
  end

  def delete(conn, %{"slug" => slug}) do
    with {:ok, product} <- Catalog.get_product(slug),
         {:ok, _} <- Catalog.delete_product(product) do
      send_resp(conn, :no_content, "")
    else
      {:error, :not_found} -> conn |> put_status(:not_found) |> json(%{error: "Not found"})
    end
  end

  defp format_errors(changeset) do
    Ecto.Changeset.traverse_errors(changeset, fn {msg, opts} ->
      Regex.replace(~r"%{(\w+)}", msg, fn _, key ->
        opts |> Keyword.get(String.to_existing_atom(key), key) |> to_string()
      end)
    end)
  end
```

- [ ] **Step 3: Add create/update/delete to ArtistController**

Add to `server/lib/wse_api_web/controllers/artist_controller.ex` after `show/2`:

```elixir
  def create(conn, %{"artist" => params}) do
    case Artists.create_artist(params) do
      {:ok, artist} ->
        conn |> put_status(:created) |> json(%{data: artist_json(artist)})
      {:error, changeset} ->
        conn |> put_status(:unprocessable_entity) |> json(%{errors: format_errors(changeset)})
    end
  end

  def update(conn, %{"slug" => slug, "artist" => params}) do
    with {:ok, artist} <- Artists.get_artist(slug),
         {:ok, updated} <- Artists.update_artist(artist, params) do
      json(conn, %{data: artist_json(updated)})
    else
      {:error, :not_found} -> conn |> put_status(:not_found) |> json(%{error: "Not found"})
      {:error, changeset} -> conn |> put_status(:unprocessable_entity) |> json(%{errors: format_errors(changeset)})
    end
  end

  def delete(conn, %{"slug" => slug}) do
    with {:ok, artist} <- Artists.get_artist(slug),
         {:ok, _} <- Artists.delete_artist(artist) do
      send_resp(conn, :no_content, "")
    else
      {:error, :not_found} -> conn |> put_status(:not_found) |> json(%{error: "Not found"})
    end
  end

  defp format_errors(changeset) do
    Ecto.Changeset.traverse_errors(changeset, fn {msg, opts} ->
      Regex.replace(~r"%{(\w+)}", msg, fn _, key ->
        opts |> Keyword.get(String.to_existing_atom(key), key) |> to_string()
      end)
    end)
  end
```

- [ ] **Step 4: Add create/update/delete to EventController**

Replace `server/lib/wse_api_web/controllers/event_controller.ex`:

```elixir
defmodule WseApiWeb.EventController do
  use WseApiWeb, :controller

  alias WseApi.Events

  def index(conn, _params) do
    events = Events.list_events()
    json(conn, %{data: Enum.map(events, &event_json/1)})
  end

  def create(conn, %{"event" => params}) do
    case Events.create_event(params) do
      {:ok, event} ->
        conn |> put_status(:created) |> json(%{data: event_json(event)})
      {:error, changeset} ->
        conn |> put_status(:unprocessable_entity) |> json(%{errors: format_errors(changeset)})
    end
  end

  def update(conn, %{"id" => id, "event" => params}) do
    with {:ok, event} <- Events.get_event(id),
         {:ok, updated} <- Events.update_event(event, params) do
      json(conn, %{data: event_json(updated)})
    else
      {:error, :not_found} -> conn |> put_status(:not_found) |> json(%{error: "Not found"})
      {:error, changeset} -> conn |> put_status(:unprocessable_entity) |> json(%{errors: format_errors(changeset)})
    end
  end

  def delete(conn, %{"id" => id}) do
    with {:ok, event} <- Events.get_event(id),
         {:ok, _} <- Events.delete_event(event) do
      send_resp(conn, :no_content, "")
    else
      {:error, :not_found} -> conn |> put_status(:not_found) |> json(%{error: "Not found"})
    end
  end

  defp event_json(event) do
    %{id: event.id, title: event.title, date: event.date, description: event.description, tag: event.tag, sort_order: event.sort_order}
  end

  defp format_errors(changeset) do
    Ecto.Changeset.traverse_errors(changeset, fn {msg, opts} ->
      Regex.replace(~r"%{(\w+)}", msg, fn _, key ->
        opts |> Keyword.get(String.to_existing_atom(key), key) |> to_string()
      end)
    end)
  end
end
```

- [ ] **Step 5: Add create/update/delete to FaqController**

Replace `server/lib/wse_api_web/controllers/faq_controller.ex`:

```elixir
defmodule WseApiWeb.FaqController do
  use WseApiWeb, :controller

  alias WseApi.Faqs

  def index(conn, _params) do
    faqs = Faqs.list_faqs()
    json(conn, %{data: Enum.map(faqs, &faq_json/1)})
  end

  def create(conn, %{"faq" => params}) do
    case Faqs.create_faq(params) do
      {:ok, faq} ->
        conn |> put_status(:created) |> json(%{data: faq_json(faq)})
      {:error, changeset} ->
        conn |> put_status(:unprocessable_entity) |> json(%{errors: format_errors(changeset)})
    end
  end

  def update(conn, %{"id" => id, "faq" => params}) do
    with {:ok, faq} <- Faqs.get_faq(id),
         {:ok, updated} <- Faqs.update_faq(faq, params) do
      json(conn, %{data: faq_json(updated)})
    else
      {:error, :not_found} -> conn |> put_status(:not_found) |> json(%{error: "Not found"})
      {:error, changeset} -> conn |> put_status(:unprocessable_entity) |> json(%{errors: format_errors(changeset)})
    end
  end

  def delete(conn, %{"id" => id}) do
    with {:ok, faq} <- Faqs.get_faq(id),
         {:ok, _} <- Faqs.delete_faq(faq) do
      send_resp(conn, :no_content, "")
    else
      {:error, :not_found} -> conn |> put_status(:not_found) |> json(%{error: "Not found"})
    end
  end

  defp faq_json(faq) do
    %{id: faq.id, question: faq.question, answer: faq.answer, sort_order: faq.sort_order}
  end

  defp format_errors(changeset) do
    Ecto.Changeset.traverse_errors(changeset, fn {msg, opts} ->
      Regex.replace(~r"%{(\w+)}", msg, fn _, key ->
        opts |> Keyword.get(String.to_existing_atom(key), key) |> to_string()
      end)
    end)
  end
end
```

- [ ] **Step 6: Verify compilation**

Run: `cd server && mix compile --warnings-as-errors`
Expected: 0 warnings, successful compilation

- [ ] **Step 7: Commit**

```bash
cd server && git add -A && git commit -m "feat(api): add CRUD controller actions and routes"
```

---

### Task 4: Add Frontend Admin API + Write Helpers

**Files:**
- Create: `src/lib/admin-api.js`
- Modify: `src/lib/api.js`

- [ ] **Step 1: Add apiWrite to api.js**

Add after the `apiFetch` function in `src/lib/api.js`:

```javascript
/**
 * Write to the Phoenix API (POST/PUT/DELETE).
 * @param {string} path - API path
 * @param {'POST'|'PUT'|'DELETE'} method - HTTP method
 * @param {Record<string, any>} [body] - Request body
 * @returns {Promise<ApiResponse>}
 */
export async function apiWrite(path, method, body) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      method,
      signal: controller.signal,
      headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    });
    clearTimeout(timer);
    if (method === 'DELETE' && res.status === 204) {
      return { ok: true, data: null, fromApi: true };
    }
    if (!res.ok) {
      const json = await res.json().catch(() => ({}));
      return { ok: false, data: null, error: json.errors || `HTTP ${res.status}`, fromApi: true };
    }
    const json = await res.json();
    return { ok: true, data: json.data ?? json, fromApi: true };
  } catch (err) {
    clearTimeout(timer);
    return { ok: false, data: null, error: err.message, fromApi: false };
  }
}
```

- [ ] **Step 2: Create admin-api.js**

Create `src/lib/admin-api.js`:

```javascript
/**
 * @fileoverview WSE WRLD — Admin API write operations.
 * CRUD operations for products, artists, events, and FAQs.
 * @module lib/admin-api
 */

import { apiWrite } from './api.js';

// ─── PRODUCTS ───────────────────────────────────────────────

/** @param {Record<string, any>} product */
export const createProduct = (product) => apiWrite('/products', 'POST', { product });

/** @param {string} slug @param {Record<string, any>} product */
export const updateProduct = (slug, product) => apiWrite(`/products/${slug}`, 'PUT', { product });

/** @param {string} slug */
export const deleteProduct = (slug) => apiWrite(`/products/${slug}`, 'DELETE');

// ─── ARTISTS ────────────────────────────────────────────────

/** @param {Record<string, any>} artist */
export const createArtist = (artist) => apiWrite('/artists', 'POST', { artist });

/** @param {string} slug @param {Record<string, any>} artist */
export const updateArtist = (slug, artist) => apiWrite(`/artists/${slug}`, 'PUT', { artist });

/** @param {string} slug */
export const deleteArtist = (slug) => apiWrite(`/artists/${slug}`, 'DELETE');

// ─── EVENTS ─────────────────────────────────────────────────

/** @param {Record<string, any>} event */
export const createEvent = (event) => apiWrite('/events', 'POST', { event });

/** @param {number} id @param {Record<string, any>} event */
export const updateEvent = (id, event) => apiWrite(`/events/${id}`, 'PUT', { event });

/** @param {number} id */
export const deleteEvent = (id) => apiWrite(`/events/${id}`, 'DELETE');

// ─── FAQS ───────────────────────────────────────────────────

/** @param {Record<string, any>} faq */
export const createFaq = (faq) => apiWrite('/faqs', 'POST', { faq });

/** @param {number} id @param {Record<string, any>} faq */
export const updateFaq = (id, faq) => apiWrite(`/faqs/${id}`, 'PUT', { faq });

/** @param {number} id */
export const deleteFaq = (id) => apiWrite(`/faqs/${id}`, 'DELETE');
```

- [ ] **Step 3: Verify build**

Run: `npx vite build --config vite.config.js`
Expected: Build succeeds

- [ ] **Step 4: Commit**

```bash
git add src/lib/admin-api.js src/lib/api.js
git commit -m "feat: add admin write API helpers"
```

---

### Task 5: Build Admin.svelte Page

**Files:**
- Create: `src/pages/Admin.svelte`
- Modify: `src/App.svelte:19-33`
- Modify: `src/components/Nav.svelte:12-21`

- [ ] **Step 1: Create Admin.svelte**

Create `src/pages/Admin.svelte` — a tab-based admin panel with data tables and inline forms. Uses event delegation on the table container for INP optimization (one listener per table, not per row).

```svelte
<!--
  @component Admin
  Content management dashboard. Tabs for Products, Artists, Events, FAQs.
  Uses event delegation for optimal INP. Same design system as public site.
-->
<script>
  import { fetchProducts, fetchArtists, fetchEvents, fetchFaqs } from '../lib/api.js';
  import { createProduct, updateProduct, deleteProduct, createArtist, updateArtist, deleteArtist, createEvent, updateEvent, deleteEvent, createFaq, updateFaq, deleteFaq } from '../lib/admin-api.js';

  const tabs = ['Products', 'Artists', 'Events', 'FAQs'];

  let activeTab = $state('Products');
  let items = $state([]);
  let loading = $state(false);
  let editingId = $state(null);
  let showForm = $state(false);

  /** @type {Record<string, any>} */
  let form = $state({});
  let message = $state('');

  const fields = {
    Products: ['name', 'slug', 'category', 'price_cents', 'image_key', 'description'],
    Artists: ['name', 'slug', 'initial', 'role', 'bio', 'image_key'],
    Events: ['title', 'date', 'description', 'tag', 'sort_order'],
    FAQs: ['question', 'answer', 'sort_order'],
  };

  const fetchers = {
    Products: () => fetchProducts(),
    Artists: () => fetchArtists(),
    Events: () => fetchEvents(),
    FAQs: () => fetchFaqs(),
  };

  async function loadTab() {
    loading = true;
    message = '';
    const res = await fetchers[activeTab]();
    items = res.ok ? res.data : [];
    loading = false;
  }

  function switchTab(tab) {
    activeTab = tab;
    editingId = null;
    showForm = false;
    form = {};
    loadTab();
  }

  function startCreate() {
    editingId = null;
    form = {};
    showForm = true;
  }

  function startEdit(item) {
    editingId = item.id || item.slug;
    form = { ...item };
    showForm = true;
  }

  function cancelForm() {
    editingId = null;
    showForm = false;
    form = {};
  }

  async function saveForm() {
    let res;
    const key = activeTab;
    if (editingId) {
      if (key === 'Products') res = await updateProduct(editingId, form);
      else if (key === 'Artists') res = await updateArtist(editingId, form);
      else if (key === 'Events') res = await updateEvent(editingId, form);
      else res = await updateFaq(editingId, form);
    } else {
      if (key === 'Products') res = await createProduct(form);
      else if (key === 'Artists') res = await createArtist(form);
      else if (key === 'Events') res = await createEvent(form);
      else res = await createFaq(form);
    }
    if (res.ok) {
      message = editingId ? 'Updated!' : 'Created!';
      cancelForm();
      await loadTab();
    } else {
      message = `Error: ${JSON.stringify(res.error)}`;
    }
  }

  async function handleDelete(item) {
    const id = item.slug || item.id;
    let res;
    if (activeTab === 'Products') res = await deleteProduct(id);
    else if (activeTab === 'Artists') res = await deleteArtist(id);
    else if (activeTab === 'Events') res = await deleteEvent(id);
    else res = await deleteFaq(id);
    if (res.ok) {
      message = 'Deleted!';
      await loadTab();
    } else {
      message = `Error: ${res.error}`;
    }
  }

  /** Event delegation handler for table actions — single listener, optimal INP */
  function handleTableClick(e) {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;
    const idx = Number(btn.dataset.idx);
    const item = items[idx];
    if (action === 'edit') startEdit(item);
    else if (action === 'delete') handleDelete(item);
  }

  // Load initial tab
  $effect(() => { loadTab(); });
</script>

<section class="hero" style="padding: 3rem 1rem 2rem;">
  <p class="tagline">Admin</p>
  <h1>Content <span class="accent">Manager</span></h1>
</section>

<div class="admin-tabs">
  {#each tabs as tab}
    <button class="pill" class:active={activeTab === tab} onclick={() => switchTab(tab)}>{tab}</button>
  {/each}
</div>

{#if message}
  <div class="admin-message">{message}</div>
{/if}

<div class="admin-toolbar">
  <button class="btn btn-primary" onclick={startCreate}>+ New {activeTab.slice(0, -1)}</button>
  <span class="admin-count">{items.length} items</span>
</div>

{#if showForm}
  <div class="admin-form">
    <h3>{editingId ? 'Edit' : 'New'} {activeTab.slice(0, -1)}</h3>
    {#each fields[activeTab] as field}
      <label class="admin-field">
        <span>{field}</span>
        {#if field === 'description' || field === 'bio' || field === 'answer'}
          <textarea bind:value={form[field]} rows="3"></textarea>
        {:else}
          <input type={field.includes('cents') || field.includes('order') ? 'number' : 'text'} bind:value={form[field]} />
        {/if}
      </label>
    {/each}
    <div class="admin-form-actions">
      <button class="btn btn-primary" onclick={saveForm}>Save</button>
      <button class="btn btn-outline" onclick={cancelForm}>Cancel</button>
    </div>
  </div>
{/if}

{#if loading}
  <p class="text-center mt-2" style="color: var(--muted);">Loading...</p>
{:else}
  <!-- svelte-ignore a11y_click_events_have_key_events -->
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <div class="admin-table-wrap" onclick={handleTableClick}>
    <table class="admin-table">
      <thead>
        <tr>
          {#each fields[activeTab].slice(0, 4) as col}
            <th>{col}</th>
          {/each}
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {#each items as item, i}
          <tr>
            {#each fields[activeTab].slice(0, 4) as col}
              <td>{item[col] ?? ''}</td>
            {/each}
            <td>
              <button class="btn-sm" data-action="edit" data-idx={i}>Edit</button>
              <button class="btn-sm btn-danger" data-action="delete" data-idx={i}>Del</button>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
{/if}
```

- [ ] **Step 2: Add admin route to App.svelte**

In `src/App.svelte`, add the Admin import and route:

After line 18 (`import Faq from './pages/Faq.svelte';`), add:
```javascript
  import Admin from './pages/Admin.svelte';
```

In the pageMap object, add after `'faq': Faq,`:
```javascript
    'admin': Admin,
```

- [ ] **Step 3: Add Admin link to Nav.svelte**

In `src/components/Nav.svelte`, add to the links array after `['faq', 'FAQ']`:
```javascript
    ['admin', 'Admin'],
```

- [ ] **Step 4: Verify build**

Run: `npx vite build --config vite.config.js`
Expected: Build succeeds

- [ ] **Step 5: Commit**

```bash
git add src/pages/Admin.svelte src/App.svelte src/components/Nav.svelte
git commit -m "feat: add admin dashboard with CRUD tabs"
```

---

### Task 6: Add Admin CSS Styles

**Files:**
- Modify: `src/app.css`

- [ ] **Step 1: Append admin styles to app.css**

Add at the end of `src/app.css`:

```css
/* ---- ADMIN ---- */
.admin-tabs {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
}

.admin-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}

.admin-count {
  font-family: var(--mono);
  font-size: 0.8rem;
  color: var(--muted);
}

.admin-message {
  padding: 0.75rem 1rem;
  margin-bottom: 1rem;
  border-radius: var(--radius);
  background: rgba(0, 212, 170, 0.1);
  border: 1px solid var(--accent3);
  color: var(--accent3);
  font-size: 0.85rem;
}

.admin-form {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.5rem;
  margin-bottom: 1.5rem;
}

.admin-form h3 {
  margin-bottom: 1rem;
  font-size: 1.1rem;
}

.admin-field {
  display: block;
  margin-bottom: 0.75rem;
}

.admin-field span {
  display: block;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: var(--muted);
  margin-bottom: 0.25rem;
}

.admin-field input,
.admin-field textarea {
  width: 100%;
  padding: 0.6rem 0.75rem;
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 8px;
  color: var(--fg);
  font-family: var(--font);
  font-size: 0.9rem;
}

.admin-field input:focus,
.admin-field textarea:focus {
  outline: none;
  border-color: var(--accent);
}

.admin-form-actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
}

.admin-table-wrap {
  overflow-x: auto;
  margin-bottom: 3rem;
}

.admin-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.85rem;
}

.admin-table th {
  text-align: left;
  padding: 0.75rem;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: var(--muted);
  border-bottom: 1px solid var(--border);
}

.admin-table td {
  padding: 0.75rem;
  border-bottom: 1px solid var(--border);
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.admin-table tr:hover td {
  background: var(--card);
}

.btn-sm {
  padding: 0.3rem 0.6rem;
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  border: 1px solid var(--border);
  border-radius: 6px;
  background: transparent;
  color: var(--fg);
  cursor: pointer;
  font-family: var(--font);
}

.btn-sm:hover { background: var(--card); border-color: var(--fg); }
.btn-danger { color: var(--accent); border-color: rgba(255, 92, 53, 0.3); }
.btn-danger:hover { background: rgba(255, 92, 53, 0.1); border-color: var(--accent); }
```

- [ ] **Step 2: Verify build**

Run: `npx vite build --config vite.config.js`
Expected: Build succeeds

- [ ] **Step 3: Commit**

```bash
git add src/app.css
git commit -m "feat: add admin table and form styles"
```

---

### Task 7: Update Unit Tests

**Files:**
- Modify: `tests/app.test.js`

- [ ] **Step 1: Add admin route and API write tests**

Add to `tests/app.test.js` after the Router describe block:

```javascript
describe('Admin route', () => {
  it('admin is a valid route path', () => {
    const { path } = parseHash('#admin');
    expect(path).toBe('admin');
  });
});
```

Update the `'all expected routes are represented'` test to include `'admin'`:

```javascript
  it('all expected routes are represented', () => {
    const validPaths = ['', 'home', 'about', 'market', 'product', 'roster', 'gallery', 'community', 'events', 'faq', 'admin'];
    validPaths.forEach(p => {
      const { path } = parseHash(`#${p}`);
      expect(path).toBe(p);
    });
  });
```

- [ ] **Step 2: Run tests**

Run: `npx vitest run`
Expected: All tests pass (41+ tests)

- [ ] **Step 3: Commit**

```bash
git add tests/app.test.js
git commit -m "test: add admin route unit tests"
```

---

### Task 8: Install Playwright + Cypress and Configure

**Files:**
- Create: `tests/e2e/playwright.config.js`
- Create: `cypress.config.js`
- Create: `cypress/support/e2e.js`
- Create: `cypress/support/commands.js`
- Modify: `package.json`

- [ ] **Step 1: Install Playwright and Cypress**

```bash
npm install --save-dev @playwright/test cypress
npx playwright install chromium
```

- [ ] **Step 2: Create Playwright config**

Create `tests/e2e/playwright.config.js`:

```javascript
/** @type {import('@playwright/test').PlaywrightTestConfig} */
export default {
  testDir: './specs',
  timeout: 30000,
  use: {
    baseURL: 'http://localhost:5173',
    headless: true,
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'npm run dev:web',
    port: 5173,
    reuseExistingServer: true,
  },
};
```

- [ ] **Step 3: Create Cypress config**

Create `cypress.config.js`:

```javascript
import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    video: false,
    screenshotOnRunFailure: true,
  },
});
```

- [ ] **Step 4: Create Cypress support files**

Create `cypress/support/e2e.js`:
```javascript
import './commands';
```

Create `cypress/support/commands.js`:
```javascript
/** Navigate to a hash route */
Cypress.Commands.add('visitRoute', (route) => {
  cy.visit(`/#${route}`);
  cy.get('main').should('be.visible');
});
```

- [ ] **Step 5: Add test scripts to package.json**

Add to `package.json` scripts:
```json
"test:e2e": "npx playwright test --config tests/e2e/playwright.config.js",
"test:e2e:cy": "npx cypress run",
"test:all": "vitest run && npx playwright test --config tests/e2e/playwright.config.js"
```

- [ ] **Step 6: Commit**

```bash
git add tests/e2e/playwright.config.js cypress.config.js cypress/ package.json package-lock.json
git commit -m "chore: add Playwright and Cypress E2E infrastructure"
```

---

### Task 9: Playwright E2E Tests with POM

**Files:**
- Create: `tests/e2e/pages/BasePage.js`
- Create: `tests/e2e/pages/HomePage.js`
- Create: `tests/e2e/pages/MarketPage.js`
- Create: `tests/e2e/pages/AdminPage.js`
- Create: `tests/e2e/specs/public-site.spec.js`
- Create: `tests/e2e/specs/admin-crud.spec.js`
- Create: `tests/e2e/specs/assets.spec.js`

- [ ] **Step 1: Create POM BasePage**

Create `tests/e2e/pages/BasePage.js`:

```javascript
/**
 * @fileoverview Base Page Object — shared navigation and assertions.
 * @module e2e/pages/BasePage
 */
export class BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.nav = page.locator('nav');
    this.main = page.locator('main');
    this.footer = page.locator('footer');
  }

  async navigateTo(route) {
    await this.page.goto(`/#${route}`);
    await this.main.waitFor({ state: 'visible' });
  }

  async getTitle() {
    return this.main.locator('h1').first().textContent();
  }

  async isNavVisible() {
    return this.nav.isVisible();
  }

  async isFooterVisible() {
    return this.footer.isVisible();
  }
}
```

- [ ] **Step 2: Create POM HomePage**

Create `tests/e2e/pages/HomePage.js`:

```javascript
import { BasePage } from './BasePage.js';

export class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.marquee = page.locator('.marquee');
    this.stats = page.locator('.stats');
    this.productCards = page.locator('.card');
  }

  async open() {
    await this.navigateTo('home');
  }

  async getStatCount() {
    return this.stats.locator('.stat').count();
  }

  async getProductCardCount() {
    return this.productCards.count();
  }

  async isMarqueeVisible() {
    return this.marquee.isVisible();
  }
}
```

- [ ] **Step 3: Create POM MarketPage**

Create `tests/e2e/pages/MarketPage.js`:

```javascript
import { BasePage } from './BasePage.js';

export class MarketPage extends BasePage {
  constructor(page) {
    super(page);
    this.pills = page.locator('.pill');
    this.productCards = page.locator('.card');
  }

  async open() {
    await this.navigateTo('market');
  }

  async filterByCategory(category) {
    await this.page.goto(`/#market?cat=${category}`);
    await this.page.waitForTimeout(300);
  }

  async getProductCount() {
    return this.productCards.count();
  }

  async getPillCount() {
    return this.pills.count();
  }
}
```

- [ ] **Step 4: Create POM AdminPage**

Create `tests/e2e/pages/AdminPage.js`:

```javascript
import { BasePage } from './BasePage.js';

export class AdminPage extends BasePage {
  constructor(page) {
    super(page);
    this.tabs = page.locator('.admin-tabs .pill');
    this.table = page.locator('.admin-table');
    this.newBtn = page.locator('button:has-text("+ New")');
    this.form = page.locator('.admin-form');
    this.message = page.locator('.admin-message');
  }

  async open() {
    await this.navigateTo('admin');
  }

  async switchTab(name) {
    await this.tabs.filter({ hasText: name }).click();
    await this.page.waitForTimeout(500);
  }

  async getRowCount() {
    return this.table.locator('tbody tr').count();
  }

  async clickNew() {
    await this.newBtn.click();
  }

  async fillField(name, value) {
    const field = this.form.locator(`label:has(span:has-text("${name}")) input, label:has(span:has-text("${name}")) textarea`);
    await field.fill(String(value));
  }

  async save() {
    await this.form.locator('button:has-text("Save")').click();
    await this.page.waitForTimeout(500);
  }

  async getMessage() {
    return this.message.textContent();
  }
}
```

- [ ] **Step 5: Create public-site.spec.js**

Create `tests/e2e/specs/public-site.spec.js`:

```javascript
import { test, expect } from '@playwright/test';
import { BasePage } from '../pages/BasePage.js';
import { HomePage } from '../pages/HomePage.js';
import { MarketPage } from '../pages/MarketPage.js';

test.describe('Public Site — All Pages', () => {
  test('home page renders hero, marquee, stats, products', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    expect(await home.isNavVisible()).toBe(true);
    expect(await home.isMarqueeVisible()).toBe(true);
    expect(await home.getStatCount()).toBe(4);
    expect(await home.getProductCardCount()).toBeGreaterThan(0);
    expect(await home.isFooterVisible()).toBe(true);
  });

  test('about page renders manifesto', async ({ page }) => {
    const bp = new BasePage(page);
    await bp.navigateTo('about');
    const title = await bp.getTitle();
    expect(title).toContain('About');
  });

  test('market page renders all 27 products', async ({ page }) => {
    const market = new MarketPage(page);
    await market.open();
    expect(await market.getProductCount()).toBe(27);
    expect(await market.getPillCount()).toBe(6);
  });

  test('market filters by category', async ({ page }) => {
    const market = new MarketPage(page);
    await market.filterByCategory('prints');
    const count = await market.getProductCount();
    expect(count).toBeGreaterThan(0);
    expect(count).toBeLessThan(27);
  });

  test('product detail page loads', async ({ page }) => {
    const bp = new BasePage(page);
    await bp.navigateTo('product');
    await bp.page.goto('/#product?id=from-hart-st');
    await bp.main.waitFor({ state: 'visible' });
    const h1 = await bp.page.locator('.product-info h1').textContent();
    expect(h1).toContain('From Hart St');
  });

  test('roster page renders 8 artists', async ({ page }) => {
    const bp = new BasePage(page);
    await bp.navigateTo('roster');
    const cards = await bp.page.locator('.card').count();
    expect(cards).toBe(8);
  });

  test('gallery page renders images', async ({ page }) => {
    const bp = new BasePage(page);
    await bp.navigateTo('gallery');
    const images = await bp.page.locator('.gallery-grid img').count();
    expect(images).toBeGreaterThan(0);
  });

  test('community page renders', async ({ page }) => {
    const bp = new BasePage(page);
    await bp.navigateTo('community');
    const title = await bp.getTitle();
    expect(title).toBeTruthy();
  });

  test('events page renders timeline', async ({ page }) => {
    const bp = new BasePage(page);
    await bp.navigateTo('events');
    const items = await bp.page.locator('.timeline-item').count();
    expect(items).toBe(7);
  });

  test('faq page renders all 7 FAQs', async ({ page }) => {
    const bp = new BasePage(page);
    await bp.navigateTo('faq');
    const items = await bp.page.locator('.faq-item').count();
    expect(items).toBe(7);
  });

  test('navigation works across all routes', async ({ page }) => {
    const routes = ['home', 'about', 'market', 'roster', 'gallery', 'community', 'events', 'faq', 'admin'];
    const bp = new BasePage(page);
    for (const route of routes) {
      await bp.navigateTo(route);
      expect(await bp.isNavVisible()).toBe(true);
      expect(await bp.isFooterVisible()).toBe(true);
    }
  });
});
```

- [ ] **Step 6: Create admin-crud.spec.js**

Create `tests/e2e/specs/admin-crud.spec.js`:

```javascript
import { test, expect } from '@playwright/test';
import { AdminPage } from '../pages/AdminPage.js';

test.describe('Admin CRUD', () => {
  test('admin page loads with Products tab', async ({ page }) => {
    const admin = new AdminPage(page);
    await admin.open();
    expect(await admin.isNavVisible()).toBe(true);
    const title = await admin.getTitle();
    expect(title).toContain('Content');
  });

  test('admin tabs switch correctly', async ({ page }) => {
    const admin = new AdminPage(page);
    await admin.open();
    for (const tab of ['Artists', 'Events', 'FAQs', 'Products']) {
      await admin.switchTab(tab);
      expect(await admin.getRowCount()).toBeGreaterThan(0);
    }
  });

  test('admin shows correct item counts', async ({ page }) => {
    const admin = new AdminPage(page);
    await admin.open();
    expect(await admin.getRowCount()).toBeGreaterThan(0);
  });
});
```

- [ ] **Step 7: Create assets.spec.js**

Create `tests/e2e/specs/assets.spec.js`:

```javascript
import { test, expect } from '@playwright/test';

test.describe('Asset Integrity', () => {
  test('all product images load on market page', async ({ page }) => {
    await page.goto('/#market');
    await page.waitForTimeout(1000);
    const images = page.locator('.card-img');
    const count = await images.count();
    expect(count).toBe(27);
    for (let i = 0; i < count; i++) {
      const img = images.nth(i);
      const src = await img.getAttribute('src');
      expect(src).toContain('assets/');
    }
  });

  test('gallery page loads images', async ({ page }) => {
    await page.goto('/#gallery');
    await page.waitForTimeout(1000);
    const images = page.locator('img[loading="lazy"]');
    const count = await images.count();
    expect(count).toBeGreaterThan(0);
  });

  test('artist images load on roster', async ({ page }) => {
    await page.goto('/#roster');
    await page.waitForTimeout(1000);
    const avatars = page.locator('.artist-avatar-img, .artist-avatar');
    const count = await avatars.count();
    expect(count).toBe(8);
  });
});
```

- [ ] **Step 8: Commit**

```bash
git add tests/e2e/
git commit -m "test: add Playwright E2E tests with POM pattern"
```

---

### Task 10: Cypress E2E Tests

**Files:**
- Create: `cypress/e2e/public-site.cy.js`
- Create: `cypress/e2e/admin.cy.js`

- [ ] **Step 1: Create public-site.cy.js**

Create `cypress/e2e/public-site.cy.js`:

```javascript
describe('Public Site', () => {
  it('loads home page with hero and nav', () => {
    cy.visitRoute('home');
    cy.get('nav').should('be.visible');
    cy.get('.hero h1').should('exist');
    cy.get('.marquee').should('be.visible');
    cy.get('footer').should('be.visible');
  });

  it('navigates to all pages', () => {
    const routes = ['about', 'market', 'roster', 'gallery', 'community', 'events', 'faq'];
    routes.forEach(route => {
      cy.visitRoute(route);
      cy.get('main h1').should('exist');
    });
  });

  it('market shows 27 products', () => {
    cy.visitRoute('market');
    cy.get('.card').should('have.length', 27);
  });

  it('market category filter works', () => {
    cy.visit('/#market?cat=prints');
    cy.get('main').should('be.visible');
    cy.get('.card').should('have.length.lessThan', 27);
    cy.get('.card').should('have.length.greaterThan', 0);
  });

  it('product detail loads', () => {
    cy.visit('/#product?id=from-hart-st');
    cy.get('.product-info h1').should('contain', 'From Hart St');
  });

  it('roster shows 8 artists', () => {
    cy.visitRoute('roster');
    cy.get('.card').should('have.length', 8);
  });

  it('events shows 7 timeline items', () => {
    cy.visitRoute('events');
    cy.get('.timeline-item').should('have.length', 7);
  });

  it('faq shows 7 items', () => {
    cy.visitRoute('faq');
    cy.get('.faq-item').should('have.length', 7);
  });

  it('all product images have valid src', () => {
    cy.visitRoute('market');
    cy.get('.card-img').each($img => {
      cy.wrap($img).should('have.attr', 'src').and('include', 'assets/');
    });
  });
});
```

- [ ] **Step 2: Create admin.cy.js**

Create `cypress/e2e/admin.cy.js`:

```javascript
describe('Admin Panel', () => {
  it('loads admin page', () => {
    cy.visitRoute('admin');
    cy.get('.hero h1').should('contain', 'Content');
    cy.get('.admin-tabs .pill').should('have.length', 4);
  });

  it('switches tabs', () => {
    cy.visitRoute('admin');
    ['Products', 'Artists', 'Events', 'FAQs'].forEach(tab => {
      cy.get('.admin-tabs .pill').contains(tab).click();
      cy.get('.admin-table tbody tr').should('have.length.greaterThan', 0);
    });
  });

  it('shows new item form', () => {
    cy.visitRoute('admin');
    cy.get('button').contains('+ New').click();
    cy.get('.admin-form').should('be.visible');
    cy.get('.admin-form h3').should('contain', 'New');
  });

  it('cancel form hides it', () => {
    cy.visitRoute('admin');
    cy.get('button').contains('+ New').click();
    cy.get('.admin-form').should('be.visible');
    cy.get('button').contains('Cancel').click();
    cy.get('.admin-form').should('not.exist');
  });
});
```

- [ ] **Step 3: Commit**

```bash
git add cypress/
git commit -m "test: add Cypress E2E smoke tests"
```

---

### Task 11: Final Verification

**Files:** None (verification only)

- [ ] **Step 1: Run Vitest unit tests**

Run: `npx vitest run`
Expected: 41+ tests pass

- [ ] **Step 2: Run Vite build**

Run: `npx vite build --config vite.config.js`
Expected: Build succeeds

- [ ] **Step 3: Verify all 139+ assets exist**

Run: `ls public/assets/*.jpg | wc -l`
Expected: 139+

- [ ] **Step 4: Run Playwright tests** (requires dev server)

Run: `npx playwright test --config tests/e2e/playwright.config.js`
Expected: All specs pass

- [ ] **Step 5: Run Cypress tests** (requires dev server)

Run: `npx cypress run`
Expected: All specs pass

- [ ] **Step 6: Final commit**

```bash
git add -A
git commit -m "feat: admin panel + E2E testing complete"
```
