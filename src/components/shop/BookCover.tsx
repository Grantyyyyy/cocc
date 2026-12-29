import Image, { type StaticImageData } from "next/image";
import CoverZoom from "@/components/shop/CoverZoom";

/** The cover as a physical book on a soft stage. */
export default function BookCover({
  cover,
  alt,
  className = "",
}: {
  cover: StaticImageData;
  alt: string;
  className?: string;
}) {
  return (
    <figure className={`relative isolate flex items-center justify-center overflow-hidden rounded-2xl bg-raised px-8 py-12 ring-1 ring-line sm:py-16 lg:py-20 ${className}`}>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_45%,rgba(130,20,217,0.35),transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-[18%] bottom-[9%] -z-10 h-8 rounded-[50%] bg-black/70 blur-2xl"
      />
      <div data-motion-book className="relative w-full max-w-[14rem] sm:max-w-[17rem] lg:max-w-[20rem]">
        <Image
          src={cover}
          alt={alt}
          sizes="(min-width: 1024px) 20rem, (min-width: 640px) 17rem, 14rem"
          className="h-auto w-full rounded-r-[4px] rounded-l-[2px] shadow-[18px_28px_50px_-12px_rgba(0,0,0,0.85)]"
        />
        {/* Spine crease and page edge give the flat cover some depth. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[7%] bg-[linear-gradient(to_right,rgba(0,0,0,0.45),rgba(255,255,255,0.12)_45%,rgba(0,0,0,0.25)_70%,transparent)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-[5px] bottom-[3px] top-[3px] w-[5px] rounded-r-[2px] bg-[repeating-linear-gradient(to_bottom,#efe6d2_0,#efe6d2_1px,#d9ceb6_1px,#d9ceb6_2px)]"
        />
      </div>
      <CoverZoom src={cover} alt={alt} />
    </figure>
  );
}
