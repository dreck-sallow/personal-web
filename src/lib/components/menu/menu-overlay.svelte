<script lang="ts">
  import { page } from "$app/state";
  import { onMount } from "svelte";
  import { scale } from "svelte/transition";
  import {
    ExternalLink,
    CodeXml,
    Earth,
    Mail,
    Monitor,
    Moon,
    Palette,
    Sun,
  } from "@lucide/svelte";
  import { localizedPath, translations, type Locale } from "$lib/i18n";

  type Theme = "light" | "dark" | "system";

  let { lang }: { lang: Locale } = $props();
  let open = $state(false);
  let theme = $state<Theme>("dark");
  let root: HTMLDivElement;
  const t = $derived(translations[lang].menu);
  const themeOptions = $derived([
    { value: "light" as const, label: t.light, icon: Sun },
    { value: "dark" as const, label: t.dark, icon: Moon },
    { value: "system" as const, label: t.system, icon: Monitor },
  ]);

  onMount(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light" || savedTheme === "dark" || savedTheme === "system") {
      theme = savedTheme;
    }

    applyTheme(theme);

    const handlePointerDown = (event: PointerEvent) => {
      if (!root?.contains(event.target as Node)) open = false;
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") open = false;
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  });

  function applyTheme(value: Theme) {
    document.documentElement.dataset.theme = value;
  }

  function selectTheme(value: Theme) {
    theme = value;
    localStorage.setItem("theme", value);
    applyTheme(value);
  }

</script>

<div class="relative" bind:this={root}>
  {#if open}
    <section
      id="site-menu"
      aria-label={t.label}
      transition:scale={{ start: 0.8, duration: 120 }}
      class="menu-panel absolute bottom-[calc(100%+1.5rem)] right-0 z-50 w-[min(21rem,calc(100vw-2rem))] origin-bottom-right translate-x-[10%] rounded-[1.8rem] border-2 border-primary bg-background/95 p-4 text-txt shadow-xl shadow-black/20 backdrop-blur-md sm:p-5"
    >
      <a
        href="mailto:arandadikson@gmail.com"
        class="flex items-center gap-4 rounded-xl px-3 py-3 font-semibold transition-colors hover:bg-foreground focus-visible:outline-2 focus-visible:outline-primary"
      >
        <Mail class="size-6" />
        <span class="flex-1">{t.contact}</span>
        <ExternalLink class="size-4 opacity-75" />
      </a>
      <a
        href="https://github.com/DreckSallow"
        target="_blank"
        rel="noreferrer"
        class="flex items-center gap-4 rounded-xl px-3 py-3 font-semibold transition-colors hover:bg-foreground focus-visible:outline-2 focus-visible:outline-primary"
      >
        <CodeXml class="size-6" />
        <span class="flex-1">GitHub</span>
        <ExternalLink class="size-4 opacity-75" />
      </a>

      <div class="my-2 border-t border-txt/15"></div>

      <div class="flex items-center gap-4 px-3 py-2">
        <Earth class="size-6 shrink-0" />
        <span class="flex-1 font-semibold">{t.language}</span>
        <div class="flex rounded-full bg-foreground p-1" aria-label={t.language}>
          {#each ["en", "es"] as value}
            <a
              href={localizedPath(page.url.pathname, value as Locale)}
              aria-current={lang === value ? "page" : undefined}
              class="min-w-12 cursor-pointer rounded-full px-3 py-2 text-sm font-bold uppercase transition-colors"
              class:bg-primary={lang === value}
              class:text-background={lang === value}
            >{value}</a>
          {/each}
        </div>
      </div>

      <div class="flex items-center gap-4 px-3 py-2">
        <Palette class="size-6 shrink-0" />
        <span class="flex-1 font-semibold">{t.theme}</span>
        <div class="flex rounded-full bg-foreground p-1" aria-label={t.theme}>
          {#each themeOptions as option}
            <button
              type="button"
              aria-label={option.label}
              aria-pressed={theme === option.value}
              onclick={() => selectTheme(option.value as Theme)}
              class="grid size-10 cursor-pointer place-items-center rounded-full transition-colors"
              class:bg-primary={theme === option.value}
              class:text-background={theme === option.value}
            ><option.icon class="size-5" /></button>
          {/each}
        </div>
      </div>
    </section>
  {/if}

  <button
    type="button"
    aria-label={open ? t.close : t.open}
    aria-expanded={open}
    aria-controls="site-menu"
    onclick={() => (open = !open)}
    class="grid size-[4.5rem] cursor-pointer place-items-center rounded-full border-2 border-primary bg-background/40 text-primary shadow-md shadow-primary/20 backdrop-blur-xs transition-colors hover:bg-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
  >
    <span class="flex w-[1.6rem] flex-col gap-1" aria-hidden="true">
      <span class="h-[3px] rounded-full bg-current"></span>
      <span class="h-[3px] rounded-full bg-current"></span>
      <span class="h-[3px] rounded-full bg-current"></span>
    </span>
  </button>
</div>

