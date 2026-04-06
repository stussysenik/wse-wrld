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
