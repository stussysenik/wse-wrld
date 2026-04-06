<!--
  @component FaqItem
  Collapsible FAQ item with question/answer toggle.
  Uses existing CSS design system (.faq-item, .faq-q, .faq-a classes).
-->
<script>
  /** @type {{ question: string, answer: string }} */
  let { question, answer } = $props();

  let open = $state(false);

  function toggle() {
    open = !open;
  }
</script>

<div class="faq-item" class:open>
  <!-- svelte-ignore a11y_click_events_have_key_events -->
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <div class="faq-q" onclick={toggle}>{question}</div>
  <div class="faq-a">{answer}</div>
</div>
