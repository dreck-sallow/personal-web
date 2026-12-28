<script lang="ts">
  import { page } from "$app/state";
  import SlidingContainer from "../highlight/sliding/sliding-container.svelte";
  import SlidingOption from "../highlight/sliding/sliding-option.svelte";
  import MenuOverlay from "../menu/menu-overlay.svelte";
  import { localizedPath, translations, type Locale } from "$lib/i18n";

  import AboutIcon from "@lucide/svelte/icons/user-round";

  import { BriefcaseBusiness, CodeXml } from "@lucide/svelte";

  let { lang }: { lang: Locale } = $props();

  const links = $derived([
    { label: translations[lang].nav.about, link: "/", icon: AboutIcon, key: "about" },
    { label: translations[lang].nav.experience, link: "/jobs", icon: BriefcaseBusiness, key: "jobs" },
    { label: translations[lang].nav.projects, link: "/projects", icon: CodeXml, key: "projects" },
  ]);

  const matchesRoute = (pathname: string, route: string) => {
    if (route === "/") return pathname === route;
    return pathname === route || pathname.startsWith(`${route}/`);
  };

  const activeLinkKey = $derived(
    links.find(({ link }) => matchesRoute(localizedPath(page.url.pathname, "en"), link))?.key ?? null,
  );
</script>

<div class="fixed bottom-10 left-1/2 z-40 flex -translate-x-1/2 items-center gap-4">
  <nav class="overflow-hidden rounded-full bg-background/40 shadow-md shadow-primary outline-2 outline-primary backdrop-blur-xs">
    <SlidingContainer
      tag="ul"
      value={activeLinkKey}
      class="relative flex h-full w-full flex-row px-3.5 py-3"
      maskClass="rounded-full bg-primary"
    >
      {#each links as { link, label, icon: Icon, key }}
        <SlidingOption
          tag="li"
          key={key}
          class={["rounded-full transition-colors duration-300", "text-txt-principal"]}
          selectedClass="!text-background"
        >
          <a
            class="relative z-10 block flex h-full w-full items-center justify-center gap-3 p-3 font-semibold md:px-9 md:py-3"
            tabindex="-1"
            href={localizedPath(link, lang)}
          >
            <Icon class="size-[1.2rem] stroke-2.5" />

            <span class="hidden uppercase md:block">{label}</span>
          </a>
        </SlidingOption>
      {/each}
    </SlidingContainer>
  </nav>

  <MenuOverlay {lang} />
</div>
