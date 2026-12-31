<script>
  import logo from "#lib/assets/foundtech-logo.svg";
  import { EMAIL, FULLVUE_SITE } from "#lib/site.js";

  const year = new Date().getFullYear();

  const COLUMNS = /** @type {const} */ ([
    {
      title: "Services",
      links: [
        { href: "/services", label: "Custom software" },
        { href: "/services/inventory-software", label: "Inventory software" },
        { href: "/services/quickbooks-integration", label: "QuickBooks integration" },
        { href: "/services/spreadsheets", label: "Replacing spreadsheets" },
        { href: "/services/hardware", label: "Hardware" },
      ],
    },
    {
      title: "Products",
      links: [
        { href: "/fullvue", label: "FullVue ERP" },
        { href: "/products/inventory-importer", label: "Inventory Importer" },
        { href: "/products/show-vue", label: "ShowVue" },
      ],
    },
    {
      title: "Company",
      links: [
        { href: "/about", label: "About us" },
        { href: "/contact", label: "Contact" },
        { href: "/privacy-policy", label: "Privacy policy" },
        { href: "/terms-of-use", label: "Terms of use" },
      ],
    },
  ]);
</script>

<footer>
  <div class="container inner">
    <div class="company">
      <img src={logo} alt="Foundational Technologies" width="250" height="50" loading="lazy" />
      <p>
        Veteran-owned software company<br />
        Appleton, Wisconsin<br />
        <a href="mailto:{EMAIL}">{EMAIL}</a>
      </p>
    </div>

    <nav aria-label="Footer">
      {#each COLUMNS as { title, links } (title)}
        <div>
          <h2>{title}</h2>
          <ul>
            {#each links as { href, label } (href)}
              <li><a {href}>{label}</a></li>
            {/each}
            {#if title === "Products"}
              <li><a href={FULLVUE_SITE}>fullvue.io</a></li>
            {/if}
          </ul>
        </div>
      {/each}
    </nav>
  </div>
  <div class="container small">
    <p>&copy; {year} Foundational Technologies, LLC. All rights reserved.</p>
    <p>
      QuickBooks and QuickBooks Online are registered trademarks of Intuit Inc. FoundTech is not affiliated with or
      endorsed by Intuit.
    </p>
  </div>
</footer>

<style>
  footer {
    padding-block: 3.5rem 1.5rem;
    background: linear-gradient(white, #d3eaf7);
    font-size: 1rem;
  }

  .inner {
    display: grid;
    gap: 2.5rem;
  }

  .company {
    min-width: 0;
  }

  .company img {
    width: 13.5rem;
    margin-bottom: 0.75rem;
  }

  nav {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 9rem), 1fr));
    gap: 2rem;
  }

  h2 {
    margin-bottom: 0.5rem;
    font-size: 1rem;
  }

  ul {
    list-style: none;
  }

  a {
    color: var(--blue-dark);
  }

  li a {
    display: inline-block;
    padding-block: 0.3rem;
    text-decoration: none;
  }

  li a:hover {
    text-decoration: underline;
  }

  .small {
    margin-top: 2.5rem;
    font-size: 0.875rem;
  }

  @media (min-width: 56rem) {
    .inner {
      grid-template-columns: 1fr 1.6fr;
    }
  }
</style>
