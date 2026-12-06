import Image from "next/image";
import Container from "@/components/ui/Container";

export default function Editorial({ dict }) {
  const editorial = dict.editorial;

  return (
    <section className="bg-ivory pb-20 lg:pb-28">
      <Container>
        <div className="grid overflow-hidden bg-forest lg:grid-cols-2">
          <div className="relative min-h-[22rem] sm:min-h-[28rem] lg:min-h-full">
            <Image
              src="/images/house-garden.jpg"
              alt={editorial.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="px-7 py-12 text-ivory sm:px-12 lg:px-14 lg:py-16">
            <p className="eyebrow text-gold">{editorial.eyebrow}</p>
            <h2 className="mt-5 text-3xl text-ivory sm:text-4xl">
              {editorial.title}
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-ivory/70 sm:text-base">
              {editorial.text}
            </p>

            <ul className="mt-8 space-y-3">
              {editorial.points.map((point) => (
                <li key={point} className="flex gap-3 text-sm text-ivory/75">
                  <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                  {point}
                </li>
              ))}
            </ul>

            <blockquote className="mt-10 border-l border-gold/50 pl-5 font-serif text-xl italic leading-snug text-ivory/90">
              „{editorial.quote}“
            </blockquote>
          </div>
        </div>
      </Container>
    </section>
  );
}