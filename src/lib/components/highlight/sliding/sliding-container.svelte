<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes, SvelteHTMLElements } from "svelte/elements";
  import { setSlidingState, SlidingState } from "./sliding.svelte";
  import { fade } from "svelte/transition";

  interface Props extends HTMLAttributes<HTMLElement> {
    children: Snippet<[]>;
    tag: keyof SvelteHTMLElements;
    value?: string | null;
    maskClass?: string;
  }

  const { children, tag, value, maskClass, ...rest }: Props = $props();

  const slidingState = setSlidingState(new SlidingState());
  let maskEl = $state<HTMLDivElement>();
  let containerEl = $state<HTMLElement>();

  $effect(() => {
    slidingState.setSelected(value ?? null);
  });

  $effect(() => {
    const current = slidingState.current;

    if (current && containerEl && maskEl) {
      const container = containerEl;
      const mask = maskEl;
      const options = Array.from(
        container.querySelectorAll<HTMLElement>("[data-option-key]"),
      );
      let frame = 0;

      const measure = () => {
        const selected = options.find((option) => option.dataset.optionKey === current);
        if (!selected) return;

        const optionRect = selected.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();
        mask.style.display = "";
        mask.style.width = `${optionRect.width}px`;
        mask.style.height = `${optionRect.height}px`;
        mask.style.translate = `${optionRect.left - containerRect.left}px ${optionRect.top - containerRect.top}px`;
      };

      const scheduleMeasure = () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(measure);
      };

      const resizeObserver = new ResizeObserver(scheduleMeasure);
      resizeObserver.observe(container);
      options.forEach((option) => resizeObserver.observe(option));
      scheduleMeasure();

      return () => {
        resizeObserver.disconnect();
        cancelAnimationFrame(frame);
      };
    } else if (maskEl) {
      maskEl.style.display = "none";
    }
  });
</script>

<svelte:element
  this={tag}
  {...rest}
  role="listbox"
  tabindex="0"
  bind:this={containerEl}
>
  {#if slidingState.current}
    <div
      bind:this={maskEl}
      transition:fade={{ delay: 250, duration: 200 }}
      class={[
        maskClass,
        "absolute left-0 top-0 pointer-events-none transition-transfom duration-300",
      ]}
    ></div>
  {/if}

  {@render children()}
</svelte:element>
