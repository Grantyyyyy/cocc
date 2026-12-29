import Link from "next/link";
import ContentMotion from "@/components/ContentMotion";
import CtaBand from "@/components/CtaBand";
import Icon from "@/components/Icon";
import PageHeader from "@/components/PageHeader";
import PublishedBooks from "@/components/PublishedBooks";
import BookCover from "@/components/shop/BookCover";
import { lessons, lifeChange } from "@/data/lifeChange";
import { siteConfig } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import community from "../../../public/img/life-groups-ministry.png";

export const metadata = pageMetadata({
  title: "Books",
  description: `Books from ${siteConfig.name}. Start with Life Change, five short lessons on salvation, repentance, forgiveness, lordship and discipleship.`,
  path: "/books",
});

export default function BooksPage() {
  return (
    <>
      <PageHeader
        title="Books"
        description="Read on your own, or go through a lesson together with your life group."
        image={community}
        imageAlt="The COCC church family gathered at a celebration, each raising one finger"
        focus="object-[50%_62%]"
      />

      <ContentMotion scene="book">
        <section aria-labelledby="life-change-title" className="py-14 sm:py-20">
          <div className="mx-auto grid max-w-[88rem] gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center">
            <BookCover cover={lifeChange.cover} alt={lifeChange.coverAlt} className="lg:col-span-6" />

            <div className="lg:col-span-5 lg:col-start-8">
              <h2
                id="life-change-title"
                className="font-display text-[clamp(2.5rem,4.5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-text"
              >
                {lifeChange.title}
              </h2>
              <p className="mt-3 text-base text-muted">By {lifeChange.author}</p>
              <p className="mt-6 max-w-[34ch] text-lg leading-7 text-text sm:text-xl sm:leading-8">
                {lifeChange.subtitle}
              </p>
              <p className="mt-3 max-w-[48ch] leading-7 text-muted">{lifeChange.summary}</p>

              <ol className="mt-8 border-t border-line">
                {lessons.map((lesson) => (
                  <li key={lesson.id} className="border-b border-line">
                    <Link
                      href={`${lifeChange.href}#${lesson.id}`}
                      className="group flex min-h-14 items-center gap-4 py-3"
                    >
                      <span className="numeric w-7 shrink-0 text-sm text-muted">{lesson.number}</span>
                      <span className="flex-1">
                        <span className="block font-display font-semibold text-text">{lesson.title}</span>
                        <span className="block text-sm text-muted">{lesson.topic}</span>
                      </span>
                      <Icon
                        name="arrow-right"
                        className="h-4 w-4 shrink-0 text-muted transition-colors duration-300 group-hover:text-gold"
                      />
                    </Link>
                  </li>
                ))}
              </ol>

              <Link
                href={lifeChange.href}
                className="group mt-8 inline-flex min-h-12 items-center gap-2 rounded-full border border-text/30 px-7 text-sm font-semibold text-text transition-[background-color,border-color,gap] duration-300 hover:gap-3 hover:border-text/60 hover:bg-text/10"
              >
                Read Life Change
                <Icon name="arrow-right" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </ContentMotion>

      <PublishedBooks />
      <CtaBand />
    </>
  );
}
