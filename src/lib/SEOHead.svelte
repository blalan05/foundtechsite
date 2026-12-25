<script>
  import { page } from "$app/state";
  import { ORGANIZATION, ORIGIN, UNLISTED } from "#lib/site.js";

  /**
   * @type {{
   *   title: string,
   *   description: string,
   *   crumbs?: { name: string, path: string }[],
   *   schema?: object[],
   * }}
   */
  let { title, description, crumbs = [], schema = [] } = $props();

  const noindex = $derived(UNLISTED.includes(page.url.pathname));
  const url = $derived(ORIGIN + page.url.pathname);
  const image = `${ORIGIN}/og-image.png`;

  const structuredData = $derived(
    JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        ORGANIZATION,
        ...schema,
        ...(crumbs.length
          ? [
              {
                "@type": "BreadcrumbList",
                itemListElement: crumbs.map(({ name, path }, index) => ({
                  "@type": "ListItem",
                  position: index + 1,
                  name,
                  item: ORIGIN + path,
                })),
              },
            ]
          : []),
      ],
    }).replaceAll("<", "\\u003c"),
  );
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  {#if noindex}
    <meta name="robots" content="noindex" />
  {:else}
    <link rel="canonical" href={url} />
  {/if}
  <meta property="og:site_name" content="FoundTech" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={url} />
  <meta property="og:image" content={image} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="FoundTech: custom software and FullVue ERP for small businesses" />
  <meta name="twitter:card" content="summary_large_image" />
  <!-- eslint-disable-next-line svelte/no-at-html-tags -- our own data, with "<" escaped above -->
  {@html `<script type="application/ld+json">${structuredData}</` + `script>`}
</svelte:head>
