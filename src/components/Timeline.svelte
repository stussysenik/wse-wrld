<!--
  @component Timeline
  Vertical timeline with dot markers for events.
  Uses existing CSS design system (.timeline, .timeline-item, .timeline-date classes).
-->
<script>
  /** @type {{ events: import('../lib/data.js').Event[] }} */
  let { events } = $props();
</script>

<div class="timeline">
  {#each events as event}
    <div class="timeline-item">
      <span class="timeline-date">{event.date} &middot; {event.tag}</span>
      <h3>{event.title}</h3>
      <p>{event.desc}</p>
    </div>
  {/each}
</div>
