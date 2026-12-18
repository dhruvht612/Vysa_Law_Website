// Watermelon UI testimonials-1 (npx shadcn add https://registry.watermelon.sh/r/testimonials-1.json).
// Kept: the centred heading, the Embla carousel of rounded cards (heading, quote, avatar initial, name and role) and
// the previous/next buttons below. Changed: the demo quotes, which were attributed to real public figures with their
// GitHub photos, are gone. Entries come only from src/data/testimonials.ts and need a recorded consent date; with
// none, the section renders nothing. No photos are shown: the avatar keeps its initial fallback.
import { Card } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { testimonials as all } from "@/data/testimonials";

export default function Testimonials1() {
  const testimonials = all.filter((t) => t.consentOn && t.quote.trim());
  if (!testimonials.length) return null;

  return (
    <section aria-labelledby="testimonials-h" className="bg-background w-full py-16 h-full items-center justify-center">
      <div className="container mx-auto px-4 md:px-6 my-auto">
        <div className="mb-16 flex flex-col items-center text-center">
          <h2 id="testimonials-h" className="text-foreground mb-4 font-serif text-4xl font-normal md:text-5xl">
            In clients' own words
          </h2>
          <p className="text-muted-foreground mt-2 max-w-2xl text-lg">
            Published with each client's written permission. Every matter is different, and no past result promises
            a similar outcome.
          </p>
        </div>

        <div className="relative mx-auto max-w-7xl">
          <Carousel
            opts={{
              align: "start",
            }}
            className="w-full"
          >
            <CarouselContent className="px-2 py-2">
              {testimonials.map((testimonial, i) => (
                <CarouselItem
                  key={i}
                  className="basis-full md:basis-1/2 lg:basis-1/3"
                >
                  <Card className="bg-muted/50 flex h-full min-h-[320px] flex-col justify-between rounded-4xl p-6 ring-0 select-none">
                    <figure className="m-0 flex h-full flex-col justify-between">
                      <div>
                        {testimonial.heading && (
                          <h3 className="text-foreground mb-2 text-2xl leading-tight font-medium md:text-2xl">
                            “{testimonial.heading}”
                          </h3>
                        )}
                        <blockquote className="text-muted-foreground m-0 mb-8 text-[15px] leading-relaxed md:text-base">
                          {testimonial.quote}
                        </blockquote>
                      </div>

                      <figcaption className="flex items-center gap-4">
                        <Avatar className="border-border h-12 w-12 border" aria-hidden="true">
                          <AvatarFallback className="bg-muted text-muted-foreground">
                            {(testimonial.name ?? "C").charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-foreground m-0 font-medium">
                            {testimonial.name ?? "A client"}
                          </p>
                          {testimonial.context && (
                            <p className="text-muted-foreground m-0 mt-0.5 text-sm">
                              {testimonial.context}
                            </p>
                          )}
                        </div>
                      </figcaption>
                    </figure>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="mt-10 flex w-full justify-center gap-2">
              <CarouselPrevious className="bg-muted hover:bg-muted/50 relative inset-0 size-10 rounded-xl border transition-colors" />
              <CarouselNext className="bg-muted hover:bg-muted/50 relative inset-0 size-10 rounded-xl transition-colors" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
