import { Mail, MapPin, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ContactSection() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ---- heading ---- */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            Get in <span className="text-blue-600">Touch</span>
          </h2>

          <p className="mt-4 text-base leading-7 text-muted-foreground md:text-lg">
            Have questions or need help? Our Jovio team is always ready to assist you.
          </p>
        </div>

        {/* ---- main card ---- */}
        <div className="mt-16 rounded-[32px] border border-blue-100 bg-card p-6 shadow-sm md:p-10">
          <div className="grid gap-6 md:grid-cols-3">
            {/* ---- Phone ---- */}
            <ContactCard
              icon={<Phone className="h-6 w-6" />}
              title="Phone"
              value="+8801XXXXXXXXX"
            />

            {/* ---- Email ---- */}
            <ContactCard
              icon={<Mail className="h-6 w-6" />}
              title="Email"
              value="support@jovio.com"
            />

            {/* ---- Location ---- */}
            <ContactCard
              icon={<MapPin className="h-6 w-6" />}
              title="Location"
              value="Jessore, Bangladesh"
            />
          </div>

          {/* ---- CTA ---- */}
          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-blue-50 pt-8 md:flex-row">
            <p className="text-sm text-muted-foreground">
              We usually respond within a few hours.
            </p>

            <Button className="rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 text-white hover:from-blue-700 hover:to-sky-600">
              Contact Now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactCard({
  icon,
  title,
  value,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
}) {
  return (
    <Card className="group border-blue-100 shadow-sm transition hover:shadow-md">
      <CardContent className="p-6 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 transition group-hover:bg-blue-600">
          <div className="text-blue-600 group-hover:text-white">{icon}</div>
        </div>

        <h3 className="mt-5 text-base font-semibold text-foreground">
          {title}
        </h3>

        <p className="mt-2 text-sm text-muted-foreground">{value}</p>
      </CardContent>
    </Card>
  );
}