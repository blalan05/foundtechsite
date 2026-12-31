<script>
  import CallToAction from "#lib/CallToAction.svelte";
  import CardGrid from "#lib/CardGrid.svelte";
  import Feature from "#lib/Feature.svelte";
  import Hero from "#lib/Hero.svelte";
  import SEOHead from "#lib/SEOHead.svelte";
  import { FULLVUE_SITE, ORGANIZATION } from "#lib/site.js";

  const MODULES = [
    {
      title: "Core",
      text: "Customers, employees, jobs and inventory, with tasks, time and materials on every job.",
      href: `${FULLVUE_SITE}/modules/jobs`,
      label: "See the Core module",
    },
    {
      title: "Sales",
      text: "Follow each lead, build the quote, and send it as a link your customer can open without an account.",
      href: `${FULLVUE_SITE}/modules/sales`,
      label: "See the Sales module",
    },
    {
      title: "Field",
      text: "Materials and mileage for a visit on one sheet, and a schedule for the work away from the shop.",
      href: `${FULLVUE_SITE}/modules/field`,
      label: "See the Field module",
    },
    {
      title: "Invoicing",
      text: "Invoices built from the job, payments, and what each customer still owes.",
      href: `${FULLVUE_SITE}/modules/invoicing`,
      label: "See the Invoicing module",
    },
    {
      title: "Purchasing",
      text: "Purchase orders, vendor bills, and when each bill is due.",
      href: `${FULLVUE_SITE}/modules/purchasing`,
      label: "See the Purchasing module",
    },
    {
      title: "Attendance",
      text: "Time punches and leave, with punched hours ready to export for whoever runs your payroll.",
      href: `${FULLVUE_SITE}/modules/attendance`,
      label: "See the Attendance module",
    },
  ];

  const CLOSER_LOOK = [
    {
      title: "Truck and warehouse stock",
      text: "See what each warehouse and truck holds, and which job used each part.",
      href: `${FULLVUE_SITE}/features/inventory`,
    },
    {
      title: "Working without a signal",
      text: "A crew can log time, parts and photos with no signal. The phone keeps them and sends them once it has a good connection.",
      href: `${FULLVUE_SITE}/features/offline-field-app`,
    },
    {
      title: "Requests from your website",
      text: "Customers say what they need and which day suits them, on a page with your logo. You choose the final time.",
      href: `${FULLVUE_SITE}/features/online-booking`,
    },
    {
      title: "How FullVue compares",
      text: "What Jobber, Housecall Pro and RepairShopr do better, what FullVue does better, and what each one costs.",
      href: `${FULLVUE_SITE}/compare`,
    },
  ];

  // The id and the words fullvue.io gives search engines, so both sites describe one product.
  const APPLICATION = {
    "@type": "SoftwareApplication",
    "@id": `${FULLVUE_SITE}/#app`,
    name: "FullVue",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: FULLVUE_SITE,
    description:
      "FullVue is modular ERP for small businesses that run jobs: quotes, scheduling, field work, inventory, purchasing, invoicing, and accounting in one place.",
    creator: { "@id": ORGANIZATION["@id"] },
  };
</script>

<SEOHead
  title="FullVue: the ERP We Build and Support | FoundTech"
  description="FullVue is FoundTech's ERP for small businesses that bill time and materials: quotes, jobs, field work, purchasing and invoicing. Built and supported in Wisconsin."
  schema={[APPLICATION]}
/>

<Hero
  lead="One system for quotes, jobs, field work, purchasing and invoicing, for small businesses that bill time and materials. The people who wrote it answer your email."
>
  {#snippet title()}<span class="brand-text">FullVue</span>, the ERP we build and support{/snippet}
  <!-- Google Analytics reports these ids, which tells the FullVue links apart. -->
  <a class="button" id="fullvue-hero-trial" href="{FULLVUE_SITE}/trial">Start a free 14-day trial</a>
  <a class="button secondary" id="fullvue-hero-pricing" href="{FULLVUE_SITE}/pricing">See prices</a>
</Hero>

<div class="section container features">
  <Feature title="Quotes your customer can sign online">
    {#snippet media()}
      <enhanced:img
        src="#lib/assets/fullvue/quote.webp"
        alt="A quote as the customer sees it: a dump trailer for $9,000, waiting for a signature"
        sizes="(min-width: 80rem) 34rem, (min-width: 52rem) 45vw, 92vw"
      />
    {/snippet}
    <p>
      Build the quote from your tasks, parts and prices, and send your customer a link. They read it and sign by typing
      their name, on a phone or a computer, with no account to set up.
    </p>
  </Feature>

  <Feature title="Everyone can see the week" flip>
    {#snippet media()}
      <enhanced:img
        src="#lib/assets/fullvue/schedule.webp"
        alt="A week in FullVue's schedule, with trailer jobs laid out by day"
        sizes="(min-width: 80rem) 34rem, (min-width: 52rem) 45vw, 92vw"
        loading="lazy"
      />
    {/snippet}
    <p>
      Jobs and people share one schedule, by the week or the day. Color it by status and late work shows in red. When
      someone asks what's next, the answer is on the screen.
    </p>
  </Feature>

  <Feature title="Bill what really happened">
    {#snippet media()}
      <enhanced:img
        src="#lib/assets/fullvue/field.webp"
        alt="A finished field sheet for a trailer job, with the bolts, nuts and paint used and the delivery mileage"
        sizes="(min-width: 80rem) 34rem, (min-width: 52rem) 45vw, 92vw"
        loading="lazy"
      />
    {/snippet}
    <p>
      Hours, materials and mileage go on the job, and you pick from them when you make the invoice. Once
      QuickBooks Online is connected, <a href="/services/quickbooks-integration">the invoice goes there too</a> when you
      save it, one way, without typing it again.
    </p>
  </Feature>
</div>

<section class="section container closer">
  <h2>A closer look on fullvue.io</h2>
  <ul>
    {#each CLOSER_LOOK as { title, text, href } (href)}
      <li>
        <h3><a {href}>{title}</a></h3>
        <p>{text}</p>
      </li>
    {/each}
  </ul>
</section>

<section class="modules">
  <div class="section container">
    <h2>Take the modules you need</h2>
    <CardGrid cards={MODULES} />
    <p>
      There are more, from accounting to hiring. <a href="{FULLVUE_SITE}/modules">See every module on fullvue.io</a>.
      Core is $1,500 a year for up to 10 employees. Most other modules add a yearly
      price, and <a href="{FULLVUE_SITE}/pricing">those prices are posted</a>. For a few, such as email and texting, ask us. The trial needs no credit card.
    </p>
  </div>
</section>

<section class="section container choice">
  <div>
    <h2>FullVue, or something custom?</h2>
    <p>
      Choose FullVue if you quote jobs, track time and materials, buy parts and send invoices. It is ready today, and a
      27-person manufacturer <a href="{FULLVUE_SITE}/company">has run its daily operations on it since 2023</a>.
    </p>
    <p>
      Choose <a href="/services">custom software</a> if your work has steps no ready-made system knows about, or if you
      only need one tool that fits the systems you already have. We make both, so ask us which one fits.
    </p>
  </div>
</section>

<CallToAction
  title="Want to talk it through first?"
  text="Tell us how you run jobs today, and we'll tell you honestly whether FullVue fits."
  topic="fullvue"
  label="Ask us about FullVue"
>
  <a class="button secondary" id="fullvue-closing-trial" href="{FULLVUE_SITE}/trial">Start a free trial</a>
</CallToAction>

<style>
  .section {
    display: grid;
    gap: 2rem;
  }

  .features {
    gap: clamp(3rem, 7vw, 5rem);
  }

  .closer {
    padding-top: 0;
  }

  .closer ul {
    display: grid;
    gap: 2rem clamp(2rem, 5vw, 4rem);
    list-style: none;
  }

  .closer li {
    display: grid;
    align-content: start;
    gap: 0.5rem;
    padding-top: 1rem;
    border-top: 1px solid var(--line);
  }

  @media (min-width: 44rem) {
    .closer ul {
      grid-template-columns: 1fr 1fr;
    }
  }

  .modules {
    background: linear-gradient(#e6f3fb, white);
  }

  .choice div {
    display: grid;
    gap: 1rem;
    max-width: 46rem;
  }
</style>
