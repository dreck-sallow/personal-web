<script lang="ts">
  import {
    BookOpen,
    Box,
    Code2,
    ExternalLink,
    GraduationCap,
    Infinity,
    Leaf,
    Mail,
    Send,
    TerminalSquare,
    UsersRound,
  } from "@lucide/svelte";
  import avatar from "$lib/assets/images/avatar.png";
  import Badge from "$lib/components/badge/badge.svelte";
  import { personal } from "$lib/i18n/personal";
  import { getLocale, translations } from "$lib/i18n";
  import { page } from "$app/state";

  const locale = $derived(getLocale(page.params.lang));
  const t = $derived(translations[locale].home);
  const { background, tech, contacts } = personal.about;

  const icons: Record<string, typeof BookOpen> = {
    "book-open": BookOpen,
    box: Box,
    code: Code2,
    graduation: GraduationCap,
    infinity: Infinity,
    leaf: Leaf,
    mail: Mail,
    send: Send,
    "terminal-square": TerminalSquare,
    "users-round": UsersRound,
  };
</script>

<svelte:head>
  <title>{t.title}</title>
  <meta name="description" content={t.description} />
</svelte:head>

<div class="flex flex-col pb-12">
  <section class="grid flex-1 items-center gap-10 border-b border-txt/15 pb-14 md:grid-cols-[1fr_360px] md:pb-18">
    <div>
      <!-- <p class="font-mono text-sm font-bold text-primary">01.</p> -->
      <h1 class="mt-3 font-newsreader text-6xl leading-none font-semibold md:text-8xl">
        Dikson Aranda
      </h1>
      <div class="mt-5 h-0.5 w-12 bg-primary"></div>

      <p class="mt-6 max-w-xl font-mono text-xl leading-relaxed text-txt md:text-2xl">
        {t.intro.lead}<span class="text-primary">{t.intro.highlight}</span>{t.intro.tail}
      </p>

      <p class="mt-6 font-mono text-sm leading-7 text-txt-soft/65">
        {t.short}
      </p>
    </div>

    <div class="flex justify-center md:justify-end">
      <img
        src={avatar}
        alt={t.avatar}
        class="size-44 rounded-full border border-txt/15 bg-foreground object-cover md:size-64"
      />
    </div>
  </section>

  <section class="grid gap-12 border-b border-txt/15 py-10 md:grid-cols-2 md:py-12">
    <article id="background" class="border-b border-txt/15 pb-10 md:border-b-0 md:pb-0">
      <h2 class="font-mono text-xl font-bold">{t.background}</h2>

      <div class="mt-7 space-y-6">
        {#each [background.soyHenry, background.english, background.selfTaught] as item}
          {@const Icon = icons[item.icon]}
          <div class="grid grid-cols-[42px_1fr] gap-4">
            <Icon class="mt-1 size-7 stroke-primary" />
            <div>
              <h3 class="font-mono text-sm font-bold md:text-base">
                {#if item.href}
                  <a
                    href={item.href}
                    class="inline-flex items-center gap-2 text-txt transition-colors hover:text-primary"
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                  >
                    {item.title[locale]}
                    <ExternalLink class="size-4 stroke-primary" />
                  </a>
                {:else}
                  {item.title[locale]}
                {/if}
              </h3>
              <p class="mt-1 font-mono text-sm leading-6 text-txt-soft/65">{item.desc[locale]}</p>
              <Badge class="mt-2">
                {item.tag[locale]}
              </Badge>
            </div>
          </div>
        {/each}
      </div>
    </article>

    <article id="i-build-and-explore">
      <h2 class="font-mono text-xl font-bold">{t.approach}</h2>

      <p class="mt-7 max-w-xl font-mono text-sm leading-7 text-txt-soft/70">
        {t.softwareDescription}
      </p>

      <div class="mt-9 grid grid-cols-3 gap-6">
        <div>
          <Box class="mb-4 size-8 stroke-primary" />
          <p class="font-mono text-sm font-bold">{t.principles.build.title}</p>
          <p class="font-mono text-sm font-bold">{t.principles.build.detail}</p>
        </div>
        <div>
          <TerminalSquare class="mb-4 size-8 stroke-primary" />
          <p class="font-mono text-sm font-bold">{t.principles.explore.title}</p>
          <p class="font-mono text-sm font-bold">{t.principles.explore.detail}</p>
        </div>
        <div>
          <Leaf class="mb-4 size-8 stroke-primary" />
          <p class="font-mono text-sm font-bold">{t.principles.simplify.title}</p>
          <p class="font-mono text-sm font-bold">{t.principles.simplify.detail}</p>
        </div>
        <!-- <div>
          <UsersRound class="mb-4 size-8 stroke-primary" />
          <p class="font-mono text-sm font-bold">Share</p>
          <p class="font-mono text-sm font-bold">What I learn</p>
        </div> -->
      </div>
    </article>
  </section>

  <section class="grid gap-10 border-b border-txt/15 py-10 md:grid-cols-2 md:py-12">
    <article id="tech-i-enjoy" class="border-b border-txt/15 pb-10 md:border-b-0 md:pb-0">
      <h2 class="font-mono text-xl font-bold">{t.tech}</h2>

      <div class="mt-7 flex flex-wrap gap-3">
        {#each tech as tech}
          <Badge>
            {tech}
          </Badge>
        {/each}
      </div>
    </article>

    <article id="lets-connect" class="md:border-l md:border-txt/15 md:pl-12">
      <h2 class="font-mono text-xl font-bold">{t.connect}</h2>

      <p class="mt-7 font-mono text-sm leading-7 text-txt-soft/70">
        {t.connectText}
      </p>

      <div class="mt-7 flex flex-wrap gap-x-8 gap-y-4">
        {#each [contacts.email, contacts.linkedin, contacts.github] as item}
          {@const Icon = icons[item.icon]}
          <a
            href={item.href}
            class="inline-flex items-center gap-3 border-b border-primary pb-1 font-mono text-sm font-bold text-txt transition-colors hover:text-primary"
            target={item.href.startsWith("http") ? "_blank" : undefined}
            rel={item.href.startsWith("http") ? "noreferrer" : undefined}
          >
            <Icon class="size-5 stroke-primary" />
            {item.label[locale]}
            <ExternalLink class="size-4 stroke-primary" />
          </a>
        {/each}
      </div>
    </article>
  </section>

  <p class="py-8 font-mono text-xs text-txt-soft/60">{t.footer}</p>
</div>
