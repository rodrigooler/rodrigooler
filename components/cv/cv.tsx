import { Mona_Sans } from 'next/font/google';
import Link from 'next/link';

import { site } from '@/lib/site';
import { education, languages, numbers, openSource, roles, skills, summary } from './content';
import styles from './cv.module.css';

const mona = Mona_Sans({ subsets: ['latin'], axes: ['wdth'], variable: '--font-mona' });

const bare = (url: string) => url.replace(/^https:\/\/(www\.)?|\/$/g, '');

export function Cv() {
  return (
    <div className={`${styles.shell} ${mona.variable}`}>
      <nav className={styles.bar} aria-label="CV">
        <Link href="/">← oler@core:~$</Link>
        <a className={styles.download} href="/rodrigo-oler-cv.pdf" download>Download PDF</a>
      </nav>

      <main className={styles.page}>
        <header className={styles.header}>
          <div>
            <h1>Rodrigo Oler Batista Silva</h1>
            <p className={styles.title}>CTO &amp; Software Engineer, Payments &amp; Fintech</p>
            <p className={styles.meta}>{site.location} / Remote</p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={site.avatar} alt="" width={64} height={64} />
          <address>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <span>+55 (016) 99366-2159</span>
            <a href={site.linkedin}>{bare(site.linkedin)}</a>
            <a href={site.github}>{bare(site.github)}</a>
            <a href={site.url}>{bare(site.url)}</a>
          </address>
        </header>

        <section aria-label="Summary">
          <p className={styles.summary}>{summary}</p>
          <dl className={styles.numbers}>
            {numbers.map((n) => (
              <div key={n.label}>
                <dt>{n.label}</dt>
                <dd>{n.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2>Experience</h2>
          {roles.map((r) => (
            <article key={r.company} className={styles.row}>
              <div>
                <h3>{r.company}</h3>
                <p className={styles.meta}>{r.when}</p>
                <p className={styles.meta}>{r.place}</p>
              </div>
              <div>
                <p className={styles.role}>{r.role}</p>
                <ul>
                  {r.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </section>

        <section>
          <h2>Skills</h2>
          {skills.map((s) => (
            <div key={s.name} className={styles.line}>
              <h3>{s.name}</h3>
              <p>{s.items}</p>
            </div>
          ))}
        </section>

        <section>
          <h2>Open source</h2>
          {openSource.map((o) => (
            <div key={o.name} className={styles.line}>
              <h3>{o.href ? <a href={o.href}>{o.name}</a> : o.name}</h3>
              <p>{o.text}</p>
            </div>
          ))}
        </section>

        <section>
          <h2>Education</h2>
          {education.map((e) => (
            <div key={e.course} className={styles.line}>
              <h3 className={styles.meta}>{e.when}</h3>
              <p>
                <strong>{e.course}</strong>, {e.school}
              </p>
            </div>
          ))}
        </section>

        <section>
          <h2>Languages</h2>
          <p>{languages}</p>
        </section>
      </main>
    </div>
  );
}
