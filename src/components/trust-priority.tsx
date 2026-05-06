import { Award, BadgeCheck, LockKeyhole, ShieldCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const trustItems = [
  {
    icon: ShieldCheck,
    title: "Client Protection",
    description:
      "Every service request is handled carefully. If something needs support, Jovio’s team is here to help.",
  },
  {
    icon: LockKeyhole,
    title: "Secure Process",
    description:
      "Your personal details and project information are managed safely and professionally.",
  },
  {
    icon: BadgeCheck,
    title: "Company Managed",
    description:
      "All work is handled directly by Jovio’s own team to keep quality consistent.",
  },
  {
    icon: Award,
    title: "Quality Guarantee",
    description:
      "We maintain high standards so every customer can receive reliable service with confidence.",
  },
];

export default function TrustPriority() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            Your Trust, our <span className="text-blue-600">priority</span>
          </h2>

          <p className="mt-4 text-base leading-7 text-muted-foreground md:text-lg">
            Safety, transparency, and quality are at the heart of every Jovio
            service.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trustItems.map((item) => {
            const Icon = item.icon;

            return (
              <Card
                key={item.title}
                className="border-blue-100 bg-background text-center shadow-sm"
              >
                <CardContent className="flex flex-col items-center p-6 md:p-8">
                  <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-blue-50">
                    <Icon className="h-8 w-8 text-blue-600" />
                  </div>

                  <h3 className="mt-8 text-xl font-bold text-foreground">
                    {item.title}
                  </h3>

                  <p className="mt-5 text-sm leading-6 text-muted-foreground">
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