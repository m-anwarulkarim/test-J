import { CheckCircle2, ShoppingBag, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function WhoIsJovioFor() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ---- heading ---- */}
        <div className="mb-14 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            Who is <span className="text-blue-600">Jovio</span> for?
          </h2>

          <p className="mx-auto mt-4 max-w-4xl text-base leading-7 text-muted-foreground md:text-lg">
            Jovio is built for customers who need reliable services — with every
            process managed directly by our own professional team.
          </p>
        </div>

        {/* ---- cards ---- */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* ---- Customers ---- */}
          <AudienceCard
            icon={<ShoppingBag className="h-8 w-8" />}
            label="Ready to get started?"
            title="Customers & Clients"
            description="Whether you need a service for personal or business needs, Jovio makes it easy to get things done through one trusted company."
            items={[
              "Simple and reliable service request process",
              "Support from a trusted professional team",
              "Clear communication from start to finish",
              "Transparent pricing with no surprises",
            ]}
          />

          {/* ---- Jovio Team ---- */}
          <AudienceCard
            icon={<Users className="h-8 w-8" />}
            label="Powered by Jovio"
            title="Jovio Team & Operations"
            description="All services, communication, and project handling are managed directly by Jovio’s internal team to ensure quality and consistency."
            items={[
              "Company-managed service delivery",
              "Dedicated in-house team support",
              "Consistent quality control on every project",
              "Organized workflow under one trusted brand",
            ]}
          />
        </div>
      </div>
    </section>
  );
}

type AudienceCardProps = {
  icon: React.ReactNode;
  label: string;
  title: string;
  description: string;
  items: string[];
};

function AudienceCard({
  icon,
  label,
  title,
  description,
  items,
}: AudienceCardProps) {
  return (
    <Card className="relative overflow-hidden rounded-[28px] border-blue-100 shadow-sm">
      {/* top gradient bar */}
      <div className="absolute left-0 top-0 h-5 w-full bg-gradient-to-r from-blue-600 to-sky-500" />

      <CardContent className="p-6 pt-12 md:p-10 md:pt-14">
        {/* icon + title */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-sm">
            {icon}
          </div>

          <div>
            <p className="text-base font-medium text-blue-600">{label}</p>

            <h3 className="mt-1 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              {title}
            </h3>
          </div>
        </div>

        {/* description */}
        <p className="mt-7 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
          {description}
        </p>

        {/* list */}
        <ul className="mt-6 space-y-4">
          {items.map((item) => (
            <li
              key={item}
              className="flex items-center gap-4 text-sm text-foreground md:text-base"
            >
              <CheckCircle2 className="h-5 w-5 shrink-0 text-green-600" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}