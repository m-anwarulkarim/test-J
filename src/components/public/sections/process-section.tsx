import {
  FilePlus2,
  MessageSquareMore,
  PackageCheck,
  UserCog,
} from "lucide-react";

const steps = [
  {
    title: "Project Submit",
    description:
      "Client form পূরণ করে project details, file, screenshot, link submit করবে.",
    icon: FilePlus2,
  },
  {
    title: "Admin Review",
    description:
      "Admin project review করে requirement বুঝে সঠিকভাবে manage করবে.",
    icon: UserCog,
  },
  {
    title: "Work Progress",
    description:
      "Assigned team member কাজ করবে এবং নিয়মিত progress update দেবে.",
    icon: PackageCheck,
  },
  {
    title: "Client Communication",
    description:
      "Client issue, correction, feedback—সব message এর মাধ্যমে maintain হবে.",
    icon: MessageSquareMore,
  },
];

export default function ProcessSection() {
  return (
    <section className="border-b bg-muted/30">
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            How It Works
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            কাজের পুরো process খুব সহজ
          </h2>
          <p className="mt-4 text-muted-foreground">
            client এর জন্য system থাকবে simple, কিন্তু ভিতরে work management হবে
            professional way তে।
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="rounded-3xl border bg-background p-6 shadow-sm"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="rounded-2xl bg-primary/10 p-3 text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="text-sm font-bold text-muted-foreground">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="text-xl font-semibold">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
