import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import Icon from "@/components/Icon";
import { lessons, lifeChange, type Passage } from "@/data/lifeChange";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: `${lifeChange.title} by ${lifeChange.author}`,
  description: `${lifeChange.subtitle}. ${lifeChange.summary}`,
  path: lifeChange.href,
});

function Passages({ items }: { items: Passage[] }) {
  return items.map((item) => (
    <p key={item.text} className="mt-4 text-[1.0625rem] leading-8 text-text/85">
      {item.text}
      {item.ref && <span className="whitespace-nowrap text-muted"> ({item.ref})</span>}
    </p>
  ));
}

export default function LifeChangePage() {
  return (
    <>
      <div className="mx-auto max-w-[88rem] px-4 py-10 sm:px-6 sm:py-14">
        <Link
          href="/books"
          className="inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors duration-300 hover:text-text"
        >
          <Icon name="chevron-left" className="h-4 w-4" />
          All books
        </Link>

        <header className="mt-6 grid gap-8 border-b border-line pb-14 sm:grid-cols-[12rem_1fr] sm:items-center sm:gap-12 sm:pb-20 lg:grid-cols-[16rem_1fr]">
          <Image
            src={lifeChange.cover}
            alt={lifeChange.coverAlt}
            preload
            sizes="(min-width: 1024px) 16rem, 12rem"
            className="h-auto w-36 rounded-lg ring-1 ring-line sm:w-full"
          />
          <div>
            <h1 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-bold leading-none tracking-[-0.035em] text-text">
              {lifeChange.title}
            </h1>
            <p className="mt-4 text-lg leading-8 text-text">{lifeChange.subtitle}</p>
            <p className="mt-1 text-muted">By {lifeChange.author}</p>
            <blockquote className="mt-8 max-w-[56ch] leading-7 text-muted">
              <p>“{lifeChange.epigraph.text}”</p>
              <footer className="mt-2 text-sm font-semibold text-text">{lifeChange.epigraph.ref}</footer>
            </blockquote>
          </div>
        </header>

        <div className="grid gap-12 pt-14 sm:pt-20 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-20">
          <nav aria-label="Lessons" className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-sm font-semibold text-text">Lessons</h2>
            <ol className="mt-3 border-t border-line">
              {lessons.map((lesson) => (
                <li key={lesson.id} className="border-b border-line">
                  <a
                    href={`#${lesson.id}`}
                    className="flex min-h-11 items-center gap-3 py-2 text-sm text-muted transition-colors duration-300 hover:text-text"
                  >
                    <span className="numeric">{lesson.number}</span>
                    {lesson.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="max-w-[68ch] space-y-24 sm:space-y-32">
            {lessons.map((lesson) => (
              <article key={lesson.id} id={lesson.id} aria-labelledby={`${lesson.id}-title`}>
                <p className="numeric text-muted">
                  {lesson.number} · {lesson.topic}
                </p>
                <h2
                  id={`${lesson.id}-title`}
                  className="mt-3 font-display text-[clamp(2rem,4.2vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.03em] text-text"
                >
                  {lesson.title}
                </h2>

                <blockquote className="mt-8 border-y border-line py-6">
                  <p className="font-display text-xl font-semibold leading-8 text-text">{lesson.verse.text}</p>
                  <footer className="mt-3 text-sm text-muted">{lesson.verse.ref}</footer>
                </blockquote>

                <div className="mt-4">
                  <Passages items={lesson.intro} />
                </div>
                {lesson.lead && <p className="mt-6 text-[1.0625rem] font-semibold leading-8 text-text">{lesson.lead}</p>}

                <ol>
                  {lesson.points.map((point, index) => (
                    <li key={point.title} className="mt-12">
                      <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-text">
                        {index + 1}. {point.title}
                      </h3>
                      {point.note && <p className="mt-1 text-muted">{point.note}</p>}
                      <Passages items={point.body} />
                    </li>
                  ))}
                </ol>

                <section
                  aria-labelledby={`${lesson.id}-application`}
                  className="mt-14 rounded-2xl bg-raised p-8 ring-1 ring-line sm:p-10"
                >
                  <h3
                    id={`${lesson.id}-application`}
                    className="font-display text-xl font-semibold tracking-[-0.02em] text-text"
                  >
                    Personal application
                  </h3>
                  <ul className="mt-5 list-disc space-y-3 pl-5 leading-7 text-text/85 marker:text-muted">
                    {lesson.application.map((question) => (
                      <li key={question}>{question}</li>
                    ))}
                  </ul>
                </section>

                {lesson.prayer && (
                  <section
                    aria-labelledby={`${lesson.id}-prayer`}
                    className="mt-6 rounded-2xl bg-violet p-8 text-text sm:p-10"
                  >
                    <h3
                      id={`${lesson.id}-prayer`}
                      className="font-display text-xl font-semibold tracking-[-0.02em]"
                    >
                      {lesson.prayer.title}
                    </h3>
                    <p className="mt-4 text-lg leading-8">{lesson.prayer.text}</p>
                  </section>
                )}
              </article>
            ))}

            <p className="border-t border-line pt-6 text-sm leading-6 text-muted">
              {lifeChange.title} by {lifeChange.author}. {lifeChange.copyright}
            </p>
          </div>
        </div>
      </div>
      <CtaBand />
    </>
  );
}
