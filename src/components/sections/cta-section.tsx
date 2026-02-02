import Image from 'next/image';
import { Button } from '@/components/ui/button';

export default function CtaSection() {
  return (
    <section
      id="contact"
      className="relative bg-secondary bg-cover bg-center"
      style={{
        backgroundImage:
          "url(https://eooummyapmrjtpphvdek.supabase.co/storage/v1/object/public/last%20background/ChatGPT%20Image%20Feb%203,%202026,%2003_18_12%20AM.png)",
      }}
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 container mx-auto">
        <div className="grid items-center gap-8 rounded-lg bg-card p-8 shadow-lg md:grid-cols-2 md:p-12">
          {/* Left content */}
          <div className="space-y-6">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-card-foreground sm:text-4xl md:text-5xl">
              Ready for Your Moment of Clarity?
            </h2>

            <p className="text-muted-foreground md:text-xl/relaxed">
              Find your focus and refresh your day. Your first case of Uncloud is waiting.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Button size="lg" className="rounded-full">
                Shop All Flavors
              </Button>

              <Button size="lg" variant="outline" className="rounded-full">
                Find a Store
              </Button>
            </div>
          </div>

          {/* Right image (NO GRILL, JUST CANS) */}
          <div className="flex items-center justify-center">
            <Image
              src="https://eooummyapmrjtpphvdek.supabase.co/storage/v1/object/public/cta%20card/ChatGPT%20Image%20Feb%203,%202026,%2003_28_11%20AM.png"
              alt="Uncloud cans"
              width={400}
              height={400}
              className="max-w-xs object-contain md:max-w-sm"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
