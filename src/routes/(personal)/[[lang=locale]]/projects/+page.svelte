<script lang="ts">
  import {
    CodeXml,
    ExternalLink,
    Earth,
  } from "@lucide/svelte";
  import Badge from "$lib/components/badge/badge.svelte";
  import { personal } from "$lib/i18n/personal";
  import { getLocale, translations } from "$lib/i18n";
  import { page } from "$app/state";

  const locale = $derived(getLocale(page.params.lang));
  const t = $derived(translations[locale].projects);

  type Project = {
    name: string;
    description: string;
    tags: readonly string[];
    github?: string;
    website?: string;
    media: { type: "image" | "video"; src: string } | null;
  };

  const entries = $derived(personal.projects.map((project): Project => ({
    ...project,
    description: project.description[locale],
  })));

  const featuredProject = $derived(entries[0]);
  const otherProjects = $derived(entries.slice(1));

  const previewClass =
    "relative overflow-hidden rounded-md border border-txt/12 bg-[#050807] shadow-[0_20px_45px_rgb(0_0_0/0.25)]";
</script>

<svelte:head>
  <title>{t.title}</title>
  <meta name="description" content={t.description} />
</svelte:head>

<div class="flex flex-col">
  <header class="max-w-2xl">
    <!-- <p class="font-mono text-sm font-bold text-primary">03.</p> -->
    <h1 class="mt-3 font-newsreader text-6xl leading-none font-semibold md:text-8xl">
      {t.heading}
    </h1>
    <div class="mt-5 h-0.5 w-12 bg-primary"></div>
    <p class="mt-6 max-w-md font-mono text-sm leading-7 text-txt/90 md:text-base">
      {t.description}
    </p>
  </header>

  <section class="mt-10 border-b border-txt/15 pb-8 md:mt-12">
    <p class="font-mono text-xs font-bold uppercase tracking-wider text-primary">
      {t.featured}
    </p>

    <article class="mt-5 grid gap-8 md:grid-cols-[minmax(0,1.15fr)_1fr] md:items-center md:gap-12">
      <div class={`${previewClass} min-h-[22.8rem]`}>
        {#if featuredProject.media?.type === "video"}
          <!-- svelte-ignore a11y_media_has_caption -->
          <video
            src={featuredProject.media.src}
            class="absolute inset-0 h-full w-full object-cover"
            controls
            playsinline
            preload="metadata"
            aria-label={`${featuredProject.name} ${t.preview}`}
          ></video>
        {:else if featuredProject.media}
          <img
            src={featuredProject.media.src}
            alt={`${featuredProject.name} ${t.preview}`}
            class="absolute inset-0 h-full w-full object-cover"
          />
        {/if}
      </div>

      <div>
        <h2 class="font-newsreader text-3xl font-semibold leading-tight text-txt md:text-4xl">
          {featuredProject.name}
        </h2>
        <p class="mt-4 max-w-xl font-mono text-sm leading-7 text-txt-soft/75">
          {featuredProject.description}
        </p>

        <div class="mt-6 flex flex-wrap gap-3">
          {#each featuredProject.tags as tag}
            <Badge>
              {tag}
            </Badge>
          {/each}
        </div>

        <div class="mt-7 flex flex-wrap gap-x-8 gap-y-4">
          {#if featuredProject.github}
            <a
              href={featuredProject.github}
              target="_blank"
              rel="noreferrer"
              class="inline-flex items-center gap-2 font-mono text-sm font-bold text-txt-soft/85 transition-colors hover:text-primary"
            >
              <CodeXml class="size-5 stroke-primary" />
              GitHub
              <ExternalLink class="size-4" />
            </a>
          {/if}
          {#if featuredProject.website}
            <a
              href={featuredProject.website}
              target="_blank"
              rel="noreferrer"
              class="inline-flex items-center gap-2 font-mono text-sm font-bold text-txt-soft/85 transition-colors hover:text-primary"
            >
              <Earth class="size-5 stroke-primary" />
              {t.website}
              <ExternalLink class="size-4" />
            </a>
          {/if}
        </div>
      </div>
    </article>
  </section>

  <section class="py-7">
    <p class="font-mono text-xs font-bold uppercase tracking-wider text-primary">
      {t.other}
    </p>

    <div class="mt-4 divide-y divide-txt/15">
      {#each otherProjects as project}
        <article class="grid gap-5 py-5 md:grid-cols-[440px_minmax(0,1fr)_minmax(220px,0.72fr)] md:items-center md:gap-x-10 md:gap-y-7">
          <div class={`${previewClass} min-h-[15rem]`}>
            {#if project.media?.type === "video"}
              <!-- svelte-ignore a11y_media_has_caption -->
              <video
                src={project.media.src}
                class="absolute inset-0 h-full w-full object-cover"
                controls
                playsinline
                preload="metadata"
                aria-label={`${project.name} ${t.preview}`}
              ></video>
            {:else if project.media}
              <img
                src={project.media.src}
                alt={`${project.name} ${t.preview}`}
                class="absolute inset-0 h-full w-full object-cover"
              />
            {/if}
          </div>

          <div>
            <h2 class="font-newsreader text-3xl font-semibold leading-tight text-txt">
              {project.name}
            </h2>
            <p class="mt-3 max-w-xl font-mono text-sm leading-7 text-txt/75">
              {project.description}
            </p>
          </div>

          <div class="md:justify-self-end">
            <div class="flex flex-wrap gap-3 md:justify-end">
              {#each project.tags as tag}
                <Badge>
                  {tag}
                </Badge>
              {/each}
            </div>

            <div class="mt-6 flex flex-wrap gap-x-7 gap-y-4 md:justify-end">
              {#if project.github}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  class="inline-flex items-center gap-2 font-mono text-sm font-bold text-txt-soft/85 transition-colors hover:text-primary"
                >
                  <CodeXml class="size-5 stroke-primary" />
                  GitHub
                  <ExternalLink class="size-4" />
                </a>
              {/if}
              {#if project.website}
                <a
                  href={project.website}
                  target="_blank"
                  rel="noreferrer"
                  class="inline-flex items-center gap-2 font-mono text-sm font-bold text-txt-soft/85 transition-colors hover:text-primary"
                >
                  <Earth class="size-5 stroke-primary" />
                  {t.website}
                  <ExternalLink class="size-4" />
                </a>
              {/if}
            </div>
          </div>
        </article>
      {/each}
    </div>
  </section>
</div>
