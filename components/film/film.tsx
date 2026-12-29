import { Mona_Sans } from 'next/font/google';
import Link from 'next/link';
import type { CSSProperties } from 'react';

import { site } from '@/lib/site';
import { faq, lead, openSource, roles, stack, stakes, vitals, work } from './content';
import { FilmPlayer } from './film-player';
import styles from './film.module.css';

const mona = Mona_Sans({ subsets: ['latin'], axes: ['wdth'], variable: '--font-mona' });

/** One span per word, so CSS can light the sentence up as the reader scrolls. */
function Words({ text }: { text: string }) {
  const words = text.split(' ');
  return words.map((word, i) => (
    <span key={i} className={styles.word} style={{ '--w': i / words.length } as CSSProperties}>
      {word}{' '}
    </span>
  ));
}

export function Film() {
  return (
    <main className={`${styles.film} ${mona.variable}`}>
      <div className={styles.stage} aria-hidden="true">
        <picture>
          <source media="(max-width: 767px)" srcSet="/film/m/000.webp" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.poster} src="/film/d/000.webp" alt="" fetchPriority="high" />
        </picture>
        <FilmPlayer />
        <div className={styles.shade} />
        <div className={styles.grain} />
        <div className={styles.vessel} />
      </div>

      <header className={styles.bar}>
        <a className={styles.prompt} href="#top">
          oler@core:~$<span className={styles.caret} aria-hidden="true" />
        </a>
        <nav aria-label="Main">
          <a className={styles.wide} href="#work">Work</a>
          <a className={styles.wide} href="#experience">Experience</a>
          <Link href="/blog/">Blog</Link>
          <a href={site.github}>GitHub</a>
          <a href={site.linkedin}>LinkedIn</a>
        </nav>
      </header>

      <section id="top" className={styles.hero} data-at="0" data-scene aria-labelledby="hero-title">
        <div className={styles.pin}>
          <p className={styles.badge}>Available for senior/lead roles</p>
          <p className={styles.name}>
            Rodrigo Oler <span>CTO &amp; Software Engineer</span>
          </p>
          <h1 id="hero-title">
            <span>I build the</span> <span>systems money</span> <span>runs through.</span>
          </h1>
          <p className={styles.lede}>
            CTO and engineer in high-stakes finance: payments, core banking, crypto rails and trading desks. 14+ years in,
            still in the code.
          </p>
          <div className={styles.actions}>
            <a className={styles.primary} href={`mailto:${site.email}`}>Get in touch</a>
            <a className={styles.secondary} href="/rodrigo-oler-cv.pdf" download>Download CV</a>
          </div>
          <p className={styles.warning}>When it fails, someone loses money.</p>
        </div>
      </section>

      <section className={styles.vitals} data-at="0.2" data-scene aria-label="Vitals">
        <div className={styles.pin}>
          <dl>
            {vitals.map((v) => (
              <div key={v.label} data-zoom>
                <dt>{v.label}</dt>
                <dd>{v.value}</dd>
              </div>
            ))}
          </dl>
          <svg className={styles.pulse} viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
            <path
              pathLength="1"
              d="M0 70H180l14-12 14 12h20l10 14 18-78 20 104 14-40h40l18-16 20 16H560l14-12 14 12h20l10 14 18-78 20 104 14-40h40l18-16 20 16H940l14-12 14 12h20l10 14 18-78 20 104 14-40H1200"
            />
          </svg>
        </div>
      </section>

      <section className={styles.stakes} data-at="0.29" data-scene aria-labelledby="stakes-title">
        <div className={styles.pin}>
          <h2 id="stakes-title" className={styles.kind}>So I design for the worst day</h2>
          <ol className={styles.steps}>
            {stakes.map((s) => (
              <li key={s.title} data-step>
                <h3>
                  <Words text={s.title} />
                </h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div id="work">
        <h2 className={styles.srOnly}>Selected work</h2>
        {work.map((w, i) => (
          <section key={w.title} className={styles.project} data-at={[0.45, 0.55, 0.64][i]} data-scene aria-labelledby={`work-${i}`}>
            <div className={styles.pin}>
              <p className={styles.kind}>
                {String(i + 1).padStart(2, '0')} / {w.kind}
              </p>
              <h3 id={`work-${i}`}>{w.title}</h3>
              <p className={styles.hook}>{w.hook}</p>
              <dl className={styles.facts}>
                <div>
                  <dt>Built</dt>
                  <dd>{w.built}</dd>
                </div>
                {w.result ? (
                  <div>
                    <dt>Result</dt>
                    <dd>{w.result}</dd>
                  </div>
                ) : null}
              </dl>
              <p className={styles.stack}>{w.stack.join('  ·  ')}</p>
            </div>
          </section>
        ))}
      </div>

      <section id="experience" className={styles.experience} data-at="0.73" aria-labelledby="experience-title">
        <h2 id="experience-title">Where I&apos;ve carried the risk.</h2>
        <ol>
          {roles.map((r) => (
            <li key={r.company + r.when} data-node>
              <p className={styles.when}>{r.when}</p>
              <h3>{r.company}</h3>
              <p className={styles.role}>{r.role}</p>
              <p>{r.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className={styles.quiet}>
        <section data-at="0.88" aria-labelledby="lead-title">
          <h2 id="lead-title">Calm under pressure, close to the code.</h2>
          <dl className={styles.rows}>
            {lead.map((l) => (
              <div key={l.title} data-node>
                <dt>{l.title}</dt>
                <dd>{l.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="stack-title">
          <h2 id="stack-title">What I reach for.</h2>
          <dl className={styles.rows}>
            {stack.map((s) => (
              <div key={s.purpose} data-node>
                <dt>{s.purpose}</dt>
                <dd>{s.tools}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="oss-title">
          <h2 id="oss-title">Built in the open.</h2>
          <dl className={styles.rows}>
            {openSource.map((o) => (
              <div key={o.name} data-node>
                <dt>{o.href ? <a href={o.href}>{o.name}</a> : o.name}</dt>
                <dd>{o.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="faq-title">
          <h2 id="faq-title">Before you ask.</h2>
          <div className={styles.faq}>
            {faq.map((f, i) => (
              <details key={f.question} name="faq" open={i === 0} data-node>
                <summary>{f.question}</summary>
                <p>{f.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>

      <section id="contact" className={styles.contact} data-at="1" aria-labelledby="contact-title">
        <h2 id="contact-title">
          <span>Building something that can&apos;t fail?</span> <span>Let&apos;s talk.</span>
        </h2>
        <p className={styles.lede}>
          Open to senior and lead engineering roles, founding teams and selective consulting. Remote preferred.
        </p>
        <a className={styles.email} href={`mailto:${site.email}`}>{site.email}</a>
        <p className={styles.links}>
          <a href={site.linkedin}>LinkedIn</a>
          <a href={site.github}>GitHub</a>
          <Link href="/cv/">CV</Link>
        </p>
      </section>
    </main>
  );
}
