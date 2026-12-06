import Image from "next/image";
import Container from "@/components/ui/Container";
import { cn } from "@/lib/utils";

export default function PageHero({
  eyebrow,
  title,
  text,
  image,
  imageAlt,
  children,
  className,
}) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-ivory/10 bg-forest text-ivory",
        className,
      )}
    >
      <div
        aria-hidden
        className="grid-lines pointer-events-none absolute inset-0 opacity-40"
      />

      <Container
        className={cn(
          "relative grid gap-10 pb-14 pt-32 sm:pb-16 sm:pt-36 lg:items-center lg:pb-20 lg:pt-44",
          image ? "lg:grid-cols-12" : "lg:grid-cols-12",
        )}
      >
        <div className={image ? "lg:col-span-7" : "lg:col-span-9"}>
          {eyebrow && <p className="eyebrow text-terracotta">{eyebrow}</p>}
          <h1 className="display-1 mt-5 text-ivory">{title}</h1>
          {text && (
            <p className="lead mt-6 max-w-2xl text-ivory/70">{text}</p>
          )}
          {children}
        </div>

        {image && (
          <div className="lg:col-span-5">
            <div className="relative aspect-[5/4] overflow-hidden lg:aspect-[4/3]">
              <Image
                src={image}
                alt={imageAlt || ""}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <span
                aria-hidden
                className="absolute left-0 top-0 h-full w-1 bg-terracotta"
              />
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
