<script lang="ts">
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

  type Theme = "light" | "dark" | "system";
  type Language = "en" | "es";

  let open = $state(false);
  let theme = $state<Theme>("dark");
  let language = $state<Language>("en");
  let root: HTMLDivElement;

  onMount(() => {
    const savedTheme = localStorage.getItem("theme");
    const savedLanguage = localStorage.getItem("language");

    if (savedTheme === "light" || savedTheme === "dark" || savedTheme === "system") {
      theme = savedTheme;
    }
    if (savedLanguage === "en" || savedLanguage === "es") {
      language = savedLanguage;
    }

    applyTheme(theme);
    document.documentElement.lang = language;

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

  function selectLanguage(value: Language) {
    language = value;
    localStorage.setItem("language", value);
    document.documentElement.lang = value;
  }
</script>

<div class="relative" bind:this={root}>
  {#if open}
    <section
      id="site-menu"
      aria-label="Site menu"
      transition:scale={{ start: 0.8, duration: 120 }}
      class="menu-panel absolute bottom-[calc(100%+1.5rem)] right-0 z-50 w-[min(21rem,calc(100vw-2rem))] origin-bottom-right translate-x-[10%] rounded-[1.8rem] border-2 border-primary bg-background/95 p-4 text-txt shadow-xl shadow-black/20 backdrop-blur-md sm:p-5"
    >
      <a
        href="mailto:arandadikson@gmail.com"
        class="flex items-center gap-4 rounded-xl px-3 py-3 font-semibold transition-colors hover:bg-foreground focus-visible:outline-2 focus-visible:outline-primary"
      >
        <Mail class="size-6" />
        <span class="flex-1">Contact me</span>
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
        <span class="flex-1 font-semibold">Language</span>
        <div class="flex rounded-full bg-foreground p-1" aria-label="Language">
          {#each ["en", "es"] as value}
            <button
              type="button"
              aria-pressed={language === value}
              onclick={() => selectLanguage(value as Language)}
              class="min-w-12 cursor-pointer rounded-full px-3 py-2 text-sm font-bold uppercase transition-colors"
              class:bg-primary={language === value}
              class:text-background={language === value}
            >{value}</button>
          {/each}
        </div>
      </div>

      <div class="flex items-center gap-4 px-3 py-2">
        <Palette class="size-6 shrink-0" />
        <span class="flex-1 font-semibold">Theme</span>
        <div class="flex rounded-full bg-foreground p-1" aria-label="Theme">
          {#each [{ value: "light", label: "Light", icon: Sun }, { value: "dark", label: "Dark", icon: Moon }, { value: "system", label: "System", icon: Monitor }] as option}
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
    aria-label={open ? "Close menu" : "Open menu"}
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

