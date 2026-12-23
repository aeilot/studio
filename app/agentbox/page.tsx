import { LanguageMenu } from "@/components/rediscover/LanguageMenu";
import { copy } from "./copy";
import type { Metadata } from "next";
import { agentboxLanguage, agentboxRoutes } from "@/lib/agentbox";
import Examples from "./Examples";
import s from "./page.module.css";

const repo = "https://github.com/aeilot/AgentBox";
const main = repo + "/blob/main/";
type Props = { searchParams: Promise<{ lang?: string | string[] }> };

async function locale({ searchParams }: Props) {
  const { lang } = await searchParams;
  return agentboxLanguage(Array.isArray(lang) ? lang[0] : lang);
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const lang = await locale(props);
  const { headline, prefix, accent, description } = copy[lang];
  const title = `AgentBox · ${headline} ${prefix}${accent}`;
  const url = agentboxRoutes[lang];
  return {
    title, description,
    icons: { icon: "/agentbox/mark.svg" },
    alternates: { canonical: url, languages: { ...agentboxRoutes, "x-default": agentboxRoutes.en } },
    openGraph: { title, description, url, images: ["/agentbox/social.png"] },
    twitter: { card: "summary_large_image", title, description, images: ["/agentbox/social.png"] },
  };
}

export default async function AgentBox(props: Props) {
  const lang = await locale(props);
  const t = copy[lang];
  const cn = lang.startsWith("zh");
  const guide = main + (cn ? "README.zh-CN.md" : "docs/guide.md");
  const install = main + "deploy/INSTALL.md";
  return (
    <div className={s.page} lang={lang}>
      <header>
        <nav>
          <a className={s.brand} href={agentboxRoutes[lang]}> <img src="/agentbox/mark.svg" width="34" height="34" alt="" />AgentBox</a>
          <a href={guide}>{t.docs}</a>
          <a href={repo}>GitHub ↗</a>
          <LanguageMenu lang={lang} label={t.language} classes={{
            root: s.lang, trigger: s.trigger, chevron: s.chevron, menu: s.menu,
          }} />
        </nav>
      </header>
      <main>
        <div className={s.grid}>
          <section className={s.hero}>
            <div>
              <a className={s.version} href={repo + "/releases"}>AgentBox v1.0 <span>↗</span></a>
              <h1>{t.headline}<br/>{t.prefix}<em>{t.accent}</em></h1>
              <p>{t.description}</p>
              <div className={s.actions}>
                <a href={install}>{t.install} <span>→</span></a>
                <a href="#examples"><span>›_</span> {t.examples}</a>
              </div>
            </div>
            <img src="/agentbox/runtime.svg" width="600" height="550" alt={t.alt} />
          </section>
        </div>
        <section className={s.demo} id="examples">
          <div>
            <small>{t.quick}</small>
            <h2>{t.command}</h2>
            <p>{t.intro}</p>
            <a href={guide}>{t.guide} →</a>
          </div>
          <Examples labels={{ copy: t.copy, copied: t.copied, fallback: t.fallback, result: t.result }}/>
        </section>
        <div className={s.band}>
          <section className={s.workflow}>
            <small>{t.workflow}</small>
            <h2>{t.handoff}</h2>
            <p>{t.transfer}</p>
            <div className={s.flow} dir="ltr">
              <code>writer.run()<b>sum(range(10))</b></code>
              <i aria-hidden="true" />
              <code>Group<b>total = 45</b></code>
              <i aria-hidden="true" />
              <code>reader.run()<b>stdout → 45</b></code>
            </div>
          </section>
        </div>
        <section className={s.details}>
          <div><small>01 / MicroVM</small><h3>{t.kernel}</h3><p>{t.isolation}</p></div>
          <div><small>02 / Group</small><h3>{t.persistent}</h3><p>{t.storage}</p></div>
          <div><small>03 / Linux</small><h3>{t.host}</h3><p>{t.limits}</p><a href={main + (cn ? "SECURITY.zh-CN.md" : "SECURITY.md")}>{t.security} ↗</a></div>
        </section>
        <section className={s.clients}>
          <small>{t.clients}</small>
          <h2>{t.choose}</h2>
          <div>
            {[
              ["CLI", t.cli, guide],
              ["Python", t.python, main + "examples/hello.py"],
              ["Rust", t.rust, main + "examples/hello.rs"],
            ].map(([name, label, href]) => (
              <a key={name} href={href}><b>{name} ↗</b>{label}</a>
            ))}
          </div>
        </section>
        <section className={s.faq}>
          <div><small>{t.faq}</small><h2>{t.deployment}</h2></div>
          <div>
            {[[t.requirements, t.hardware], [t.files, t.retention], [t.tenants, t.trust]].map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <footer><a href="/">← Evolution Studio</a><a href={repo + "/releases"}>{t.releases} ↗</a></footer>
    </div>
  );
}
