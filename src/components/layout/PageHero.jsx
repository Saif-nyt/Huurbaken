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
    <section className={cn("border-b border-forest/10 bg-ivory", className)}>
      <Container className="grid gap-10 py-14 sm:py-16 lg:grid-cols-12 lg:items-end lg:py-20">
        <div className={image ? "lg:col-span-7" : "lg:col-span-9"}>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className="mt-5 text-[2.4rem] leading-[1.05] text-forest sm:text-5xl lg:text-[3.6rem]">
            {title}
          </h1>
          {text && (
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {text}
            </p>
          )}
          {children}
        </div>

        {image && (
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden bg-stone">
              <Image
                src={image}
                alt={imageAlt || ""}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}