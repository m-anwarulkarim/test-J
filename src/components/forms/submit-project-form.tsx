"use client";

import { useMemo, useState } from "react";
import { services } from "@/lib/services-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Paperclip, SendHorizonal, ShieldCheck } from "lucide-react";

type TSubmitProjectFormProps = {
  selectedService?: string;
};

export default function SubmitProjectForm({
  selectedService,
}: TSubmitProjectFormProps) {
  const [attachments, setAttachments] = useState<File[]>([]);

  const serviceOptions = useMemo(
    () =>
      services.map((service) => ({
        label: service.title,
        value: service.slug,
      })),
    [],
  );

  const defaultService = serviceOptions.some(
    (item) => item.value === selectedService,
  )
    ? selectedService
    : "";

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setAttachments(files);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    console.log({
      fullName: formData.get("fullName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      companyName: formData.get("companyName"),
      service: formData.get("service"),
      projectTitle: formData.get("projectTitle"),
      budget: formData.get("budget"),
      deadline: formData.get("deadline"),
      projectDetails: formData.get("projectDetails"),
      referenceLink: formData.get("referenceLink"),
      attachments,
    });

    alert("Project submitted successfully!");
    e.currentTarget.reset();
    setAttachments([]);
  };

  return (
    <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-[32px] border border-blue-100 bg-card p-6 shadow-sm sm:p-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold tracking-tight">
            Project Submission Form
          </h2>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">
            সঠিক তথ্য দিলে আমরা আপনার কাজ দ্রুত review করতে এবং সঠিকভাবে শুরু
            করতে পারব।
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input
                id="fullName"
                name="fullName"
                placeholder="আপনার নাম লিখুন"
                required
                className="h-12 rounded-2xl border-blue-100 focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-100"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                name="phone"
                placeholder="01XXXXXXXXX"
                required
                className="h-12 rounded-2xl border-blue-100 focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-100"
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                className="h-12 rounded-2xl border-blue-100 focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-100"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="companyName">Company Name</Label>
              <Input
                id="companyName"
                name="companyName"
                placeholder="Optional"
                className="h-12 rounded-2xl border-blue-100 focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-100"
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="service">Service Category</Label>
              <select
                id="service"
                name="service"
                defaultValue={defaultService}
                className="h-12 w-full rounded-2xl border border-blue-100 bg-background px-4 text-sm outline-none ring-0 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                required
              >
                <option value="">সার্ভিস সিলেক্ট করুন</option>
                {serviceOptions.map((service) => (
                  <option key={service.value} value={service.value}>
                    {service.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="projectTitle">Project Title</Label>
              <Input
                id="projectTitle"
                name="projectTitle"
                placeholder="যেমন: Business Website Design"
                required
                className="h-12 rounded-2xl border-blue-100 focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-100"
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="budget">Budget</Label>
              <Input
                id="budget"
                name="budget"
                placeholder="যেমন: 10,000 BDT"
                className="h-12 rounded-2xl border-blue-100 focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-100"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="deadline">Deadline</Label>
              <Input
                id="deadline"
                name="deadline"
                type="date"
                className="h-12 rounded-2xl border-blue-100 focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-100"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="projectDetails">Project Details</Label>
            <Textarea
              id="projectDetails"
              name="projectDetails"
              placeholder="আপনার project সম্পর্কে বিস্তারিত লিখুন..."
              required
              className="min-h-[160px] rounded-2xl border-blue-100 focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-100"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="referenceLink">Reference Link</Label>
            <Input
              id="referenceLink"
              name="referenceLink"
              placeholder="https://example.com"
              className="h-12 rounded-2xl border-blue-100 focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-100"
            />
          </div>

          <div className="space-y-3">
            <Label htmlFor="attachments">Attachments / Screenshot / File</Label>

            <label
              htmlFor="attachments"
              className="flex min-h-[120px] cursor-pointer flex-col items-center justify-center rounded-[28px] border border-dashed border-blue-200 bg-blue-50/40 p-6 text-center transition hover:border-blue-400 hover:bg-blue-50"
            >
              <Paperclip className="h-6 w-6 text-blue-600" />
              <p className="mt-3 text-sm font-medium">
                Screenshot, file বা document upload করুন
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                PNG, JPG, PDF, DOC, ZIP ইত্যাদি
              </p>
            </label>

            <Input
              id="attachments"
              name="attachments"
              type="file"
              multiple
              onChange={handleFileChange}
              className="hidden"
            />

            {attachments.length > 0 ? (
              <div className="rounded-2xl border border-blue-100 bg-background p-4">
                <p className="text-sm font-medium">Selected Files</p>

                <div className="mt-3 space-y-2">
                  {attachments.map((file) => (
                    <div
                      key={`${file.name}-${file.size}`}
                      className="rounded-xl border border-blue-100 bg-blue-50/40 px-3 py-2 text-sm text-muted-foreground"
                    >
                      {file.name}
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <Button
            type="submit"
            size="lg"
            className="h-12 rounded-2xl bg-gradient-to-r from-blue-600 to-sky-500 px-6 text-white shadow-[0_12px_30px_rgba(37,99,235,0.28)] hover:from-blue-700 hover:to-sky-600"
          >
            কাজ জমা দিন
            <SendHorizonal className="ml-2 h-4 w-4" />
          </Button>
        </form>
      </div>

      <div className="space-y-6">
        <div className="rounded-[32px] border border-blue-100 bg-card p-6 shadow-sm sm:p-8">
          <h3 className="text-xl font-semibold">জমা দেওয়ার আগে যা দেখবেন</h3>

          <div className="mt-5 space-y-3">
            {[
              "Project title এবং details যত পরিষ্কার হবে, review তত সহজ হবে।",
              "Reference link বা screenshot দিলে requirement বুঝতে সুবিধা হবে।",
              "Budget ও deadline দিলে planning দ্রুত করা যাবে।",
              "আপনার email বা phone অনুযায়ী profile auto-create হতে পারে।",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-background p-4"
              >
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
                <p className="text-sm leading-7 text-muted-foreground">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[32px] border border-blue-200 bg-gradient-to-br from-blue-500 to-sky-500 p-6 text-white shadow-sm sm:p-8">
          <p className="text-sm font-medium text-white/80">Quick Process</p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight">
            Submit → Review → Assign → Delivery
          </h3>
          <p className="mt-3 text-sm leading-7 text-white/85">
            কাজ submit করার পর admin review করবে, তারপর প্রয়োজন অনুযায়ী team এর
            কাছে assign করবে, এবং পুরো process structured way তে এগোবে।
          </p>
        </div>
      </div>
    </div>
  );
}
