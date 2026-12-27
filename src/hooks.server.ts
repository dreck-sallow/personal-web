import type { Handle } from "@sveltejs/kit";

export const handle: Handle = async ({ event, resolve }) => {
  const isSpanish = event.url.pathname === "/es" || event.url.pathname.startsWith("/es/");

  return resolve(event, {
    transformPageChunk: ({ html }) => html.replace("%lang%", isSpanish ? "es" : "en"),
  });
};
