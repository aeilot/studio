import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LanguageMenu } from "@/components/rediscover/LanguageMenu";
import { docs, repository, sundancerLanguage, sundancerRoutes } from "@/lib/sundancer";
import { Examples, Installer, InstallProvider } from "./controls";
import { copy } from "./copy";
import styles from "./sundancer.module.css";

type Props = { searchParams: Promise<{ lang?: string }> };

const positioning = "Personal Computing Infrastructure + Distributed Harness";

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const lang = sundancerLanguage((await searchParams).lang);
  const title = `Sundancer — ${positioning}`;
  const { description } = copy[lang];
  const images = [{ url: "/sundancer/social.png", width: 1200, height: 630, alt: "Sundancer" }];

  return {
    title,
    description,
    alternates: {
      canonical: sundancerRoutes[lang],
      languages: { ...sundancerRoutes, "x-default": sundancerRoutes.en },
    },
    icons: { icon: "/sundancer/icon.svg" },
    openGraph: { type: "website", title, description, images, url: sundancerRoutes[lang] },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

function Arrow() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3.5 12.5l9-9m-8 0h8v8" />
    </svg>
  );
}

function Brand() {
  return (
    <a className={styles.brand} href="#top">
      <Image src="/sundancer/icon.svg" width={36} height={36} alt="" />
      Sundancer
    </a>
  );
}

function ShellExample({ commands }: { commands: [string, string][] }) {
  return (
    <div className={styles.shell}>
      {commands.map(([comment, command]) => (
        <div key={command}>
          <span># {comment}</span>
          <code>{command}</code>
        </div>
      ))}
    </div>
  );
}

const stageIcons = [
  <path
    key="place"
    d="M4 5h8v7H4zM24 4h8v8h-8zM14 24h8v8h-8zM8 13v3q0 2 2 2h16q2 0 2-2v-3M18 18v5"
  />,
  <path key="pass" d="M6 5h14l6 6v5m-6-11v7h6M6 5v26h11M11 18h6m-6 5h3m6 2 4 4 8-9" />,
  <path key="resume" d="M5 15A13 13 0 1 1 6 24M5 7v8h8m5-5v9l6 3" />,
];

export default async function SundancerPage({ searchParams }: Props) {
  const lang = sundancerLanguage((await searchParams).lang);
  const cn = lang === "zh-Hans";
  const t = copy[lang];
  const { methods, copy: copyLabel, copied, failed, reviewScript, release } = t;
  const labels = { methods, copy: copyLabel, copied, failed, reviewScript, release };
  const views = [
    {
      item: t.chat,
      guide: "pilot",
      preview: (
        <a className={styles.screen} href="/sundancer/mission.svg" aria-label={t.chat.enlarge}>
          <Image
            src="/sundancer/mission.svg"
            loading="eager"
            width={1200}
            height={762}
            alt={t.chat.alt}
          />
        </a>
      ),
    },
    {
      item: t.mcp,
      guide: "mcp",
      preview: (
        <ShellExample
          commands={[
            [t.mcp.preview, "sundancer setup codex"],
            [t.mcp.apply, "sundancer setup codex --apply"],
            [t.mcp.inspect, "sundancer setup claude --read-only"],
          ]}
        />
      ),
    },
    {
      item: t.cli,
      guide: "projects",
      preview: (
        <ShellExample
          commands={[
            [t.cli.configure, "sundancer init"],
            [t.cli.preview, "sundancer ci --preview"],
            [t.cli.run, "sundancer ci"],
            [t.cli.collect, "sundancer ci status"],
          ]}
        />
      ),
    },
  ];

  return (
    <div className={styles.page} id="top" lang={lang}>
      <a className={styles.skip} href="#main">
        {t.skip}
      </a>
      <header className={styles.header}>
        <Brand />
        <nav aria-label={t.nav}>
          <a className={styles.sectionLink} href="#infrastructure">
            {t.infrastructure}
          </a>
          <a className={styles.sectionLink} href="#harness">
            {t.harness}
          </a>
          <a className={styles.sectionLink} href="#install">
            {t.install}
          </a>
          <a href={`${docs}/README.md`}>
            {t.docs}
            <Arrow />
          </a>
        </nav>
        <div className={styles.utilities}>
          <LanguageMenu
            lang={lang}
            label={t.language}
            classes={{
              root: styles.language,
              trigger: styles.languageTrigger,
              chevron: styles.chevron,
              menu: styles.languageMenu,
            }}
          />
          <a href={repository} aria-label="GitHub">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.11.82-.26.82-.58v-2.24c-3.34.72-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .1-.78.41-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.11-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.17a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.3c0 .33.21.7.82.58A12 12 0 0 0 12 .3Z" />
            </svg>
            <span>GitHub</span>
          </a>
        </div>
      </header>

      <InstallProvider labels={labels}>
        <main id="main">
          <section className={styles.hero}>
            <Image
              className={styles.sunrise}
              src="/sundancer/first-light.webp"
              width={3600}
              height={1760}
              priority
              unoptimized
              alt=""
            />
            <h1>Sundancer</h1>
            <p className={styles.positioning} lang="en">
              <span>Personal Computing Infrastructure</span>
              <span className={styles.plus}>+</span>
              <span>Distributed Harness</span>
            </p>
            <p className={styles.intro}>{t.intro}</p>
            <Installer />
            <a className={styles.start} href="#install">
              {t.start}
              <svg
                width="17"
                height="17"
                viewBox="0 0 18 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 2v13m-5-5 5 5 5-5" />
              </svg>
            </a>
          </section>

          <section className={styles.fleet} id="infrastructure">
            <div>
              <p className={styles.label} lang="en">
                Personal Computing Infrastructure
              </p>
              <h2>{t.pairing}</h2>
              <p>{t.devices}</p>
              <p>{t.network}</p>
              <a className={styles.more} href={`${docs}/network.md`}>
                {t.learn}
                <Arrow />
              </a>
            </div>
            <figure>
              <Image src="/sundancer/fleet.svg" loading="eager" width={660} height={500} alt="" />
              <figcaption>{t.example}</figcaption>
            </figure>
          </section>

          <section className={styles.harness} id="harness">
            <p className={styles.label} lang="en">
              Distributed Harness
            </p>
            <h2>{t.conversation}</h2>
            <p><InlineCommands text={t.shared} /></p>
            <Examples label={t.interfaces} names={views.map(({ item }) => item.name)}>
              {views.map(({ item, guide, preview }) => (
                <div className={styles.panel} key={item.name}>
                  <div>
                    <h3>{item.heading}</h3>
                    <p><InlineCommands text={item.text} /></p>
                    <a className={styles.more} href={`${docs}/${guide}.md`}>
                      {item.link}
                      <Arrow />
                    </a>
                  </div>
                  <figure>
                    {preview}
                    <figcaption>{item.caption}</figcaption>
                  </figure>
                </div>
              ))}
            </Examples>
          </section>

          <section className={styles.runtime}>
            <h2>{t.runtime}</h2>
            <p>{t.execution}</p>
            <div className={styles.stages}>
              {t.stages.map(([heading, detail], i) => (
                <div key={heading}>
                  <svg
                    width="36"
                    height="36"
                    viewBox="0 0 36 36"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    {stageIcons[i]}
                  </svg>
                  <h3>{heading}</h3>
                  <p>{detail}</p>
                </div>
              ))}
            </div>
            <a className={styles.more} href={`${docs}/architecture.md`}>
              {t.architecture}
              <Arrow />
            </a>
          </section>

          <section className={styles.install} id="install">
            <h2>{t.first}</h2>
            <p>{t.platforms}</p>
            <Installer />
            <p><InlineCommands text={t.instructions} /></p>
            <div className={styles.guides}>
              <a
                className={styles.more}
                href={
                  cn ? `${repository}/blob/main/README.zh-CN.md#快速开始` : `${docs}/quick-start.md`
                }
              >
                {t.quick}
                <Arrow />
              </a>
              <a className={styles.more} href={`${docs}/distribution.md#linux-packages`}>
                {t.linux}
                <Arrow />
              </a>
              <a className={styles.more} href={`${repository}/releases`}>
                {t.more}
                <Arrow />
              </a>
            </div>
          </section>
        </main>
      </InstallProvider>
      <footer className={styles.footer}>
        <Brand />
        <nav aria-label={t.footer}>
          <a href={`${repository}/blob/main/LICENSE`}>{t.license}</a>
          <a href={`${docs}/README.md`}>{t.docs}</a>
          <a href={repository}>GitHub</a>
          <Link href="/">
            Evolution Studio
            <Arrow />
          </Link>
        </nav>
      </footer>
    </div>
  );
}

function InlineCommands({ text }: { text: string }) {
  return text.split("`").map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part));
}
