import { CheckCircle2, Clock3, Users, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Users,
    title: "Dedicated Team",
    description:
      "Our in-house Jovio team handles every project with full responsibility and care.",
  },
  {
    icon: Clock3,
    title: "On-Time Delivery",
    description:
      "We value your time and ensure every service is delivered within the promised timeline.",
  },
  {
    icon: CheckCircle2,
    title: "Reliable Quality",
    description:
      "Each project goes through quality checks to maintain consistency and excellence.",
  },
  {
    icon: Sparkles,
    title: "Smooth Experience",
    description:
      "From start to finish, we make the process simple, clear, and stress-free.",
  },
];

export default function WhyWorkWithUs() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* heading */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            Why Work With <span className="text-blue-600">Jovio</span>?
          </h2>

          <p className="mt-4 text-base leading-7 text-muted-foreground md:text-lg">
            We don’t just provide services — we deliver reliable solutions with
            a dedicated team you can trust.
          </p>
        </div>

        {/* cards */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item) => {
            const Icon = item.icon;

            return (
              <Card
                key={item.title}
                className="group border-blue-100 shadow-sm transition hover:shadow-md"
              >
                <CardContent className="p-6 md:p-8">
                  {/* icon */}
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 transition group-hover:bg-blue-600">
                    <Icon className="h-6 w-6 text-blue-600 transition group-hover:text-white" />
                  </div>

                  {/* title */}
                  <h3 className="mt-6 text-lg font-bold text-foreground">
                    {item.title}
                  </h3>

                  {/* desc */}
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}