import Link from "next/link";
import styles from "./page.module.css";

const metrics = [
  { value: "650+", label: "Published articles" },
  { value: "18", label: "Industries covered" },
  { value: "92%", label: "Repeat clients" },
];

const services = [
  {
    title: "Thought leadership",
    description:
      "Executive-byline pieces that translate complex insights into conversations the market remembers.",
    bullets: [
      "Founder ghostwriting with dedicated voice calibration",
      "Deep interviews that surface original angles and proof points",
      "Audience research and distribution-ready messaging",
    ],
  },
  {
    title: "Product storytelling",
    description:
      "Launch narratives, feature spotlights, and lifecycle content that connect product capabilities to buyer pains.",
    bullets: [
      "Narrative design and positioning alignment workshops",
      "Editorial roadmaps mapped to funnels and personas",
      "Release-ready copy that ships with the product team",
    ],
  },
  {
    title: "Growth & SEO articles",
    description:
      "Long-form evergreen resources engineered to rank, convert, and deliver compounding traffic over time.",
    bullets: [
      "Search intent modeling with competitive gap analysis",
      "Content outlines that blend expert quotes with research",
      "On-page optimization, schema hints, and refresh cycles",
    ],
  },
];

const process = [
  {
    title: "Kickoff and editorial blueprint",
    description:
      "We inventory your existing work, surface standout proof, and capture tone, cadence, and boundaries in an actionable guide.",
    artifact: "Deliverable: editorial voice & strategy brief",
  },
  {
    title: "Research and angle validation",
    description:
      "We pair stakeholder interviews with desk research, data pulls, and SME reviews to land an angle your competitors haven't published.",
    artifact: "Deliverable: annotated outline with positioning notes",
  },
  {
    title: "Drafting and iterative polish",
    description:
      "Expect two feedback loops that tighten narrative, sharpen clarity, and ensure every claim is backed by proof or a clear POV.",
    artifact: "Deliverable: publication-ready draft in shared workspace",
  },
  {
    title: "Launch enablement",
    description:
      "We package social copy, newsletter snippets, and CTA ideas so your team can ship faster and extend the article's lifespan.",
    artifact: "Deliverable: enablement kit with launch checklist",
  },
];

const articles = [
  {
    category: "SaaS GTM",
    title: "Designing a product onboarding story customers finish",
    summary:
      "How one PLG team cut their time-to-first-value in half by pairing narrative mapping with activation telemetry.",
    readingTime: "7 min read",
  },
  {
    category: "Climate Tech",
    title: "Scaling carbon markets without sacrificing trust",
    summary:
      "A deep dive into verification layers, incentive design, and why transparency dashboards matter more than ever.",
    readingTime: "8 min read",
  },
  {
    category: "AI Infrastructure",
    title: "Operational guardrails for machine learning rollouts",
    summary:
      "A blueprint for aligning data teams and compliance early enough to make enterprise AI deployments stick.",
    readingTime: "11 min read",
  },
];

const testimonials = [
  {
    quote:
      "They pull out insights we didn't realize were unique and craft narratives that feel unmistakably ours. It's the closest thing to an in-house editor-at-large.",
    author: "Amelia Park — VP Marketing, Northwind AI",
  },
  {
    quote:
      "From keyword targeting to final copy, every line earns its place. The articles climb rankings quickly and sustain conversions quarters later.",
    author: "Devon Hughes — Director of Growth, Fieldguide",
  },
];

const faqs = [
  {
    question: "Do you really write the articles end-to-end?",
    answer:
      "Yes. We handle research, interviews, outlining, drafting, revisions, and final polish. Your time is spent reviewing, not starting from scratch.",
  },
  {
    question: "Can you match a specific brand voice or executive tone?",
    answer:
      "Voice systems are part of kickoff. We build style references, language do's and don'ts, and cadence cues by reviewing past work and running guided interviews.",
  },
  {
    question: "What topics do you cover?",
    answer:
      "We regularly dive into SaaS, AI, data platforms, fintech, climate, and developer tooling. Niche topics simply mean more research time on our side.",
  },
  {
    question: "How fast can we publish?",
    answer:
      "Standard cadence is a two-week turn from approved outline to final draft, with rush options when launch timelines demand it.",
  },
];

export default function Home() {
  return (
    <div className={styles.wrapper}>
      <header className={styles.hero}>
        <span className={styles.badge}>Editorial Studio</span>
        <h1 className={styles.title}>
          Yes — we write articles your audience will finish and share.
        </h1>
        <p className={styles.subtitle}>
          Strategy-led content creation for teams that need trustworthy,
          well-researched, and conversion-ready articles without adding headcount.
        </p>
        <div className={styles.actions}>
          <Link href="#contact" className={styles.primaryAction}>
            Start a project
          </Link>
          <Link href="#samples" className={styles.secondaryAction}>
            Read recent work
          </Link>
        </div>
        <div className={styles.metrics}>
          {metrics.map((metric) => (
            <div key={metric.label} className={styles.metric}>
              <span className={styles.metricValue}>{metric.value}</span>
              <span className={styles.metricLabel}>{metric.label}</span>
            </div>
          ))}
        </div>
      </header>

      <main>
        <section className={styles.section} id="services">
          <div className={styles.sectionHeader}>
            <span className={styles.kicker}>Services</span>
            <h2>Article programs engineered for reach and trust</h2>
            <p>
              We combine investigative research, narrative framing, and SEO
              fundamentals to deliver articles that add to the conversation
              instead of echoing it.
            </p>
          </div>
          <div className={styles.featuresGrid}>
            {services.map((service) => (
              <article key={service.title} className={styles.featureCard}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul>
                  {service.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section} id="process">
          <div className={styles.sectionHeader}>
            <span className={styles.kicker}>Process</span>
            <h2>From kickoff to launch without guesswork</h2>
            <p>
              A transparent workflow keeps stakeholders aligned and ensures every
              article pushes the business forward.
            </p>
          </div>
          <ol className={styles.timeline}>
            {process.map((step, index) => (
              <li key={step.title} className={styles.timelineItem}>
                <div className={styles.timelineNumber}>{index + 1}</div>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  <span className={styles.artifact}>{step.artifact}</span>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.section} id="samples">
          <div className={styles.sectionHeader}>
            <span className={styles.kicker}>Sample Work</span>
            <h2>Recent articles clients approved and published</h2>
            <p>
              Each piece blends primary research, actionable frameworks, and a
              point of view that belongs to you.
            </p>
          </div>
          <div className={styles.samplesGrid}>
            {articles.map((article) => (
              <article key={article.title} className={styles.sampleCard}>
                <div className={styles.sampleHeader}>
                  <span className={styles.sampleTag}>{article.category}</span>
                  <span className={styles.sampleMeta}>{article.readingTime}</span>
                </div>
                <h3>{article.title}</h3>
                <p>{article.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section} id="testimonials">
          <div className={styles.sectionHeader}>
            <span className={styles.kicker}>Testimonials</span>
            <h2>Marketing leaders on partnering with us</h2>
            <p>
              We operate as an embedded editorial partner who sweats the details
              so you can ship confidently.
            </p>
          </div>
          <div className={styles.testimonialList}>
            {testimonials.map((testimonial) => (
              <blockquote
                key={testimonial.author}
                className={styles.testimonialCard}
              >
                <p className={styles.testimonialQuote}>{testimonial.quote}</p>
                <footer className={styles.testimonialAuthor}>
                  {testimonial.author}
                </footer>
              </blockquote>
            ))}
          </div>
        </section>

        <section className={styles.section} id="faq">
          <div className={styles.sectionHeader}>
            <span className={styles.kicker}>FAQ</span>
            <h2>Answers to the questions teams ask before we start</h2>
          </div>
          <div className={styles.faqList}>
            {faqs.map((faq) => (
              <article key={faq.question} className={styles.faqItem}>
                <h3 className={styles.faqQuestion}>{faq.question}</h3>
                <p className={styles.faqAnswer}>{faq.answer}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <section className={styles.cta} id="contact">
        <div className={styles.ctaCard}>
          <div>
            <span className={styles.kicker}>Let&apos;s collaborate</span>
            <h2>Bring us the next article on your roadmap</h2>
            <p>
              Tell us about the audience you need to reach and the outcomes you
              want to drive. We&apos;ll reply with a tailored scope, timeline,
              and kickoff slots within one business day.
            </p>
          </div>
          <div className={styles.ctaActions}>
            <a
              className={styles.primaryAction}
              href="mailto:editor@articlestudio.co?subject=Let%27s%20write%20an%20article"
            >
              Email the team
            </a>
            <Link href="#services" className={styles.secondaryAction}>
              Explore services
            </Link>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <span>Article Studio · Crafting standout articles since 2018</span>
        <nav>
          <Link href="#services">Services</Link>
          <Link href="#process">Process</Link>
          <Link href="#samples">Samples</Link>
          <Link href="#faq">FAQ</Link>
        </nav>
      </footer>
    </div>
  );
}
