import BlogFeed from "@/components/BlogFeed";
import SharePortfolio from "@/components/SharePortfolio";
import SiteHeader from "@/components/SiteHeader";
import { data } from "@/lib/content";

const profilePage = { "@context": "https://schema.org", "@type": "ProfilePage", "@id": "https://theadityashah.com/#profile", url: "https://theadityashah.com/", name: "Aditya Shah — DevOps Engineer, Community Manager & Public Speaker", mainEntity: { "@id": "https://theadityashah.com/#person" } };

const Arrow = () => <svg aria-hidden="true" viewBox="0 0 20 20"><path d="M4 10h11M11 5l5 5-5 5" /></svg>;

export default function Home() {
  return <>
    <a className="skip-link" href="#main">Skip to main content</a><SiteHeader /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePage) }} />
    <main id="main">
      <section className="home-hero" id="home" aria-labelledby="hero-title">
        <div className="hero-stage">
          <div className="section-shell hero-stage-inner">
            <div className="stage-copy">
              <p className="eyebrow stage-location">Bhopal, India</p>
              <h1 id="hero-title">Aditya <span>Shah<span aria-hidden="true">.</span></span></h1>
              <p className="stage-lede">I lead hosting support at WPMU&nbsp;DEV and debug WordPress in production.</p>
              <p className="stage-summary">I’ve organized WordPress Bhopal since 2015 and speak at WordCamps and meetups.</p>
              <div className="stage-actions">
                <a className="button stage-primary" href="#impact">Explore my work <Arrow /></a>
                <a className="text-link stage-secondary" href="/speaking/">Invite me to speak <Arrow /></a>
              </div>
            </div>
          </div>

          <figure className="stage-photo">
            <picture>
              <source media="(max-width: 600px)" srcSet="/images/aditya-shah-wordcamp-bhopal-2025.webp" type="image/webp" />
              <source media="(max-width: 600px)" srcSet="/images/aditya-shah-wordcamp-bhopal-2025.jpg" />
              <source srcSet="/images/aditya-shah-on-stage.webp" type="image/webp" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/aditya-shah-on-stage.jpg" alt="Aditya Shah smiling at a microphone behind the podium" width={1600} height={1068} fetchPriority="high" />
            </picture>
            <figcaption>WordCamp Bhopal · 2025</figcaption>
          </figure>
        </div>

        <div className="section-shell stage-utilities">
          <SharePortfolio />
        </div>
      </section>

      <section className="proof-strip" aria-label="Career proof points"><div className="section-shell proof-grid">{data.stats.map((stat) => <article key={stat.label}><strong>{stat.value.toLocaleString("en-IN")}{stat.suffix}</strong><h2>{stat.label}</h2><p>{stat.detail}</p></article>)}</div></section>

      <section className="section section-shell" id="capabilities">
        <header className="section-intro split-intro"><div><p className="eyebrow">Where I operate</p><h2>Customers. Infrastructure.<br />Everything between.</h2></div><p>My work starts where a customer-visible problem meets a production system—and often continues into the team, process, or tool that prevents it happening again.</p></header>
        <div className="capability-list">{data.whatIDo.map((item, index) => <article key={item.title} className="capability-row"><p className="row-index">0{index + 1}</p><div><h3>{item.title}</h3><p>{item.description}</p></div><ul>{item.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul></article>)}</div>
      </section>

      <section className="section impact-section" id="impact">
        <div className="section-shell">
          <header className="section-intro split-intro">
            <div><p className="eyebrow">Selected impact</p><h2>Work made visible.</h2></div>
            <p>A sample report and two write-ups from my work in WordPress hosting, security, and automation.</p>
          </header>
          <div className="impact-grid">
            {data.tools.map((tool) => (
              <a className={`impact-card impact-${tool.visual}`} href={tool.url} target="_blank" rel="noopener noreferrer" key={tool.shortName}>
                <div className="impact-copy">
                  <p className="eyebrow">{tool.category}</p>
                  <h3>{tool.shortName}</h3>
                  <p>{tool.description}</p>
                  <span className="card-link">{tool.label} <Arrow /></span>
                </div>
                {tool.visual === "logs" && (
                  <figure className="impact-report">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={tool.url} alt="Log Analyzer report showing 240 requests and a 13.3% error rate" width={1140} height={770} loading="lazy" />
                    <figcaption>Log Analyzer report · Synthetic traffic</figcaption>
                  </figure>
                )}
                {tool.visual === "security" && (
                  <ol className="impact-steps" aria-label="Cleanup workflow">
                    <li>Preserve evidence</li><li>Find the entry point</li><li>Recover and verify</li>
                  </ol>
                )}
                {tool.visual === "automation" && (
                  <ol className="impact-steps" aria-label="Automation workflow">
                    <li>Collect context</li><li>Review findings</li><li>Run approved tasks</li>
                  </ol>
                )}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-shell" id="experience">
        <header className="section-intro split-intro"><div><p className="eyebrow">Experience</p><h2>Leadership without<br />leaving the terminal.</h2><a className="text-link experience-resume" href="/recruiter/">View résumé <Arrow /></a></div><p>My current scope joins team leadership, technical customer experience, and production operations. Earlier roles built the WordPress and WooCommerce foundation underneath it.</p></header>
        <div className="experience-list">{data.experience.map((experience, index) => <article key={`${experience.company}-${experience.period}`} className="experience-row"><div className="experience-meta"><p>0{index + 1}</p><span>{experience.period}</span></div><div className="experience-title"><h3>{experience.role}</h3><p>{experience.company} · {experience.remote ? "Remote" : experience.type}</p></div><ul>{experience.highlights.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div>
      </section>

      <section className="section community-section" id="community"><div className="section-shell community-layout"><header className="section-intro"><p className="eyebrow">Community manager & speaker</p><h2>Technical work grows when it is shared.</h2><p>WordPress has been part of my career since 2014. Organizing, speaking, teaching, and contributing keep me connected to the people behind the platform.</p><a className="text-link" href="https://profiles.wordpress.org/ethicaladitya/" target="_blank" rel="me noopener noreferrer">View WordPress.org profile <Arrow /></a></header>
        <div>
          <figure className="community-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/wordpress-bhopal-community.webp" alt="WordCamp Bhopal attendees gathered for a group portrait outside the venue" width={1280} height={852} loading="lazy" />
            <figcaption>WordCamp Bhopal <a href="https://wpbhopal.org/">Photo via WordPress Bhopal</a></figcaption>
          </figure>
          <div className="community-grid">{data.community.map((item) => <article key={item.event}><p className="eyebrow">{item.years}</p><h3>{item.event}</h3><strong>{item.role}</strong><p>{item.description}</p></article>)}<article className="community-speaking"><p className="eyebrow">Speaking / WordCamp</p><h3>{data.speaking.headline}</h3><p>{data.speaking.summary}</p>
            <figure style={{ margin: "1.25rem 0" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/devfest-bhopal-opening.webp" alt="Aditya Shah holds a microphone, with his name on the screen behind him and Dhaari to the right." width={1536} height={1024} loading="lazy" style={{ display: "block", width: "100%", height: "auto" }} />
              <figcaption>Opening DevFest Bhopal 2026 at Minto Hall, Bhopal.</figcaption>
            </figure>
            <ul className="speaking-events" aria-label="Speaking events">{data.speaking.events.map((event) => <li key={event}>{event}</li>)}</ul><ul className="speaking-topics" aria-label="Speaking topics">{data.speaking.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul><a className="text-link speaking-cta" href="/speaking/">Talks, recordings & speaker kit <Arrow /></a></article><article className="community-open-source"><p className="eyebrow">Open source</p><h3>WP-CLI & WordPress.org</h3><strong>Contributor history</strong><p>Contributions across WP-CLI and the wider WordPress ecosystem.</p></article></div>
        </div>
      </div></section>

      <BlogFeed fallback={data.blog} />

      <section className="contact-section home-contact" id="contact"><div className="section-shell contact-layout"><p className="eyebrow">Let’s talk</p><h2>Need someone who can lead the room and read the logs?</h2><p>I’m open to conversations about technical support leadership, customer engineering, DevOps engineering, Linux systems administration, AI engineering, WordPress infrastructure, platform operations, and technical community roles, and to speaking invitations for WordCamps, DevFests, meetups, and conferences.</p><div className="contact-actions"><a className="button button-primary" href={`mailto:${data.meta.email}`}>Email Aditya <Arrow /></a><a className="text-link" href="/speaking/">Invite me to speak <Arrow /></a><a className="text-link" href={data.meta.linkedin} target="_blank" rel="me noopener noreferrer">Connect on LinkedIn <Arrow /></a></div></div></section>
    </main>
    <footer className="site-footer"><div className="section-shell"><a className="footer-mark" href="#home">AS<span>.</span></a><p>Infrastructure · WordPress · Community · Speaking</p><nav aria-label="Social links"><a href={data.meta.github} rel="me">GitHub</a><a href={data.meta.linkedin} rel="me">LinkedIn</a><a href="https://adityashah.blog/" rel="me">Blog</a></nav><p>© {new Date().getFullYear()} Aditya Shah</p></div></footer>
  </>;
}
