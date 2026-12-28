import type { Metadata } from "next";
import Link from "next/link";
import { brands } from "@/content/brands";
import { resolveLocale } from "@/lib/i18n/page";
import { href, pageMetadata } from "@/lib/site";
import { Container, PageHero, SectionHeading } from "@/components/ui/Section";
import { LogoMark, RoseMark } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";

type P = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale, t } = await resolveLocale(params);
  return pageMetadata({ locale, path: "/about", title: t.about.title, description: t.about.description });
}

export default async function AboutPage({ params }: P) {
  const { locale, t } = await resolveLocale(params);
  return (
    <>
      <PageHero eyebrow={t.about.eyebrow} title={t.about.title} text={t.about.intro} />

      <section className="py-20 sm:py-28">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <SectionHeading eyebrow={t.about.missionTitle} title={t.hero.titleB} text={t.about.mission} />
          <div className="gold-frame reveal relative grid aspect-square max-w-md place-items-center justify-self-center overflow-hidden rounded-full bg-ink sm:w-full">
            <LogoMark className="spin-slow h-2/3 w-2/3 opacity-90" id="about-mark" />
          </div>
        </Container>
      </section>

      <section className="bg-pearl py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow={t.about.eyebrow} title={t.about.valuesTitle} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.about.values.map((v) => (
              <div key={v.title} className="card-lux reveal p-7">
                <Icon name="check" className="h-6 w-6 text-gold-600" />
                <h3 className="display mt-4 text-2xl">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-graphite">{v.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-noir grain py-20 text-white sm:py-28">
        <Container>
          <SectionHeading tone="dark" eyebrow={t.about.eyebrow} title={t.about.processTitle} />
          <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {t.about.process.map((s, i) => (
              <li key={s.title} className="reveal border-t border-gold-400/40 pt-6">
                <span className="display text-gold text-5xl">{i + 1}</span>
                <h3 className="display mt-3 text-2xl">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div className="reveal flex flex-col justify-center rounded-[1.5rem] border border-dashed border-gold-400/70 bg-gold-50 p-10 text-center">
            <RoseMark className="mx-auto h-10 w-10 text-gold-600" />
            <h2 className="display mt-4 text-3xl">{t.about.teamTitle}</h2>
            <p className="mt-3 text-graphite">{t.about.teamText}</p>
          </div>
          <div className="reveal">
            <h2 className="eyebrow text-gold-600">{t.nav.brands}</h2>
            <ul className="mt-5 divide-y divide-mist border-y border-mist">
              {brands.map((b) => (
                <li key={b.slug}>
                  <Link href={href(locale, `/brands/${b.slug}`)} className="group flex items-center justify-between gap-4 py-5">
                    <span>
                      <span className="display block text-2xl">{b.name}</span>
                      <span className="text-sm text-graphite">{b.tagline[locale]}</span>
                    </span>
                    <Icon name="arrow" className="h-5 w-5 shrink-0 text-gold-600 transition group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link href={href(locale, "/brands")} className="btn btn-dark mt-8">{t.about.cta}</Link>
          </div>
        </Container>
      </section>
    </>
  );
}
