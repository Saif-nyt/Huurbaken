import Image from "next/image";
import Container from "@/components/ui/Container";

export default function Editorial({ dict }) {
  const editorial = dict.editorial;

  return (
    <section className="bg-alabaster pb-20 lg:pb-28">
      <Container>
        <div className="grid overflow-hidden bg-forest lg:grid-cols-2">
          <div className="relative min-h-[22rem] sm:min-h-[30rem] lg:min-h-full">
            <Image
              src="/images/house-garden.jpg"
              alt={editorial.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="relative px-7 py-12 text-ivory sm:px-12 lg:px-14 lg:py-16">
            <p className="eyebrow text-terracotta">{editorial.eyebrow}</p>
            <h2 className="display-2 mt-5 text-ivory">{editorial.title}</h2>
            <p className="lead mt-6 text-ivory/70">{editorial.text}</p>

            <ul className="mt-9 space-y-3.5">
              {editorial.points.map((point) => (
                <li key={point} className="flex gap-3 text-sm text-ivory/80">
                  <span
                    aria-hidden
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-terracotta"
                  />
                  {point}
                </li>
              ))}
            </ul>

            <blockquote className="mt-10 border-l border-terracotta/60 pl-5 font-serif text-xl italic leading-snug text-ivory/90">
              „{editorial.quote}“
            </blockquote>
          </div>
        </div>
      </Container>
    </section>
  );
}
