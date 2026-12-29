import Icon from "@/components/Icon";
import ContentMotion from "@/components/ContentMotion";
import BuyBox from "@/components/shop/BuyBox";
import BookCover from "@/components/shop/BookCover";
import { books } from "@/data/books";
import { siteConfig } from "@/data/site";

const perks = [
  { icon: "pin", title: "Free pickup", body: `Sundays at ${siteConfig.venue.name}` },
  { icon: "truck", title: "Delivery", body: `Within ${siteConfig.venue.city}, fee confirmed on Messenger` },
  { icon: "wallet", title: "Easy payment", body: "GCash, bank transfer, or cash on pickup" },
] as const;

export default function PublishedBooks() {
  const book = books[0];

  return (
    <ContentMotion scene="book">
      <section id="books" aria-labelledby="books-title" className="py-14 sm:py-20">
        <div className="mx-auto max-w-[88rem] px-4 sm:px-6">
          <div className="border-t border-line pt-6">
            <h2
              id="books-title"
              className="font-display text-xl font-semibold tracking-[-0.02em] text-text"
            >
              Published books
            </h2>
          </div>

          <article className="grid gap-10 pt-10 sm:pt-14 lg:grid-cols-12 lg:items-center lg:gap-10">
            <BookCover cover={book.cover} alt={book.coverAlt} className="lg:col-span-6" />

            <div className="lg:col-span-5 lg:col-start-8">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold">
                {book.format}
              </p>
              <h3 className="mt-3 font-display text-[clamp(2.5rem,4.5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-text">
                {book.title}
              </h3>
              <p className="mt-3 text-base text-muted">By {book.author}</p>

              <p className="mt-6 max-w-[34ch] text-lg leading-7 text-text sm:text-xl sm:leading-8">
                {book.subtitle}
              </p>
              <p className="mt-3 max-w-[40ch] leading-7 text-muted">
                {book.tagline}. {book.foreword}.
              </p>

              <div className="mt-8 border-t border-line pt-8">
                <BuyBox book={book} />
              </div>

              <ul className="mt-8 grid gap-4 border-t border-line pt-6 sm:grid-cols-3 sm:gap-5">
                {perks.map((perk) => (
                  <li key={perk.title} className="flex gap-3 sm:flex-col sm:gap-2">
                    <Icon name={perk.icon} className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                    <div>
                      <p className="text-sm font-semibold text-text">{perk.title}</p>
                      <p className="mt-0.5 text-xs leading-5 text-muted">{perk.body}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <a
                href={siteConfig.messenger}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm text-muted underline decoration-text/25 underline-offset-4 transition-colors duration-300 hover:text-text hover:decoration-gold"
              >
                <Icon name="chat" className="h-4 w-4" />
                Questions about the book? Message us
                <span className="sr-only"> on Messenger (opens in a new tab)</span>
              </a>
            </div>
          </article>
        </div>
      </section>
    </ContentMotion>
  );
}
