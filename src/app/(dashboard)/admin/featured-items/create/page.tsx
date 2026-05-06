"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "@tanstack/react-form";
import { z } from "zod";
import { ArrowLeft, Loader2, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useServices } from "@/hooks/Useservices";
import { FeaturedItemAction } from "@/actions/Featureditem.action";

const formSchema = z.object({
  slug: z.string().min(1, "Slug is required"),
  serviceId: z.string(),
  title: z.string().min(1, "Title is required"),
  shortDescription: z.string().min(1, "Short description is required"),
  description: z.string().min(1, "Description is required"),
  longDescription: z.string(),
  category: z.string().min(1, "Category is required"),
  image: z.string().min(1, "Image URL is required"),
  overview: z.string().min(1, "Overview is required"),
  challenge: z.string().min(1, "Challenge is required"),
  solution: z.string().min(1, "Solution is required"),
  result: z.string().min(1, "Result is required"),
  rating: z.string(),
  reviews: z.string(),
});

type TFeature = { text: string };
type TTech = { name: string };
type TImage = { url: string };
type TPackageFeature = { text: string };
type TPackage = {
  name: string;
  price: string;
  description: string;
  deliveryDays: string;
  revisions: string;
  features: TPackageFeature[];
};

export default function AdminCreateFeaturedItemPage() {
  const router = useRouter();
  const { services } = useServices();

  const [features, setFeatures] = useState<TFeature[]>([{ text: "" }]);
  const [technologies, setTechnologies] = useState<TTech[]>([{ name: "" }]);
  const [images, setImages] = useState<TImage[]>([{ url: "" }]);
  const [packages, setPackages] = useState<TPackage[]>([]);

  const form = useForm({
    defaultValues: {
      slug: "",
      serviceId: "",
      title: "",
      shortDescription: "",
      description: "",
      longDescription: "",
      category: "",
      image: "",
      overview: "",
      challenge: "",
      solution: "",
      result: "",
      rating: "",
      reviews: "",
    },
    validators: { onSubmit: formSchema },
    onSubmit: async ({ value }) => {
      const result = await FeaturedItemAction.createFeaturedItemAction({
        slug: value.slug.trim(),
        serviceId: value.serviceId?.trim() || undefined,
        title: value.title.trim(),
        shortDescription: value.shortDescription.trim(),
        description: value.description.trim(),
        longDescription: value.longDescription?.trim() || undefined,
        category: value.category.trim(),
        image: value.image.trim(),
        overview: value.overview.trim(),
        challenge: value.challenge.trim(),
        solution: value.solution.trim(),
        result: value.result.trim(),
        rating: value.rating ? Number(value.rating) : undefined,
        reviews: value.reviews ? Number(value.reviews) : undefined,
        features: features.filter((f) => f.text.trim()),
        technologies: technologies.filter((t) => t.name.trim()),
        images: images.filter((img) => img.url.trim()),
        packages: packages.map((pkg) => ({
          name: pkg.name,
          price: Number(pkg.price),
          description: pkg.description,
          deliveryDays: Number(pkg.deliveryDays),
          revisions: Number(pkg.revisions),
          features: pkg.features.filter((f) => f.text.trim()),
        })),
      });

      if (!result.success) {
        toast.error(result.message);
        return;
      }

      toast.success("Featured item created!");
      router.push("/admin/featured-items");
    },
  });

  // ---- array helpers ----
  const addItem = <T,>(setter: React.Dispatch<React.SetStateAction<T[]>>, item: T) =>
    setter((prev) => [...prev, item]);
  const removeItem = <T,>(setter: React.Dispatch<React.SetStateAction<T[]>>, index: number) =>
    setter((prev) => prev.filter((_, i) => i !== index));
  const updateItem = <T,>(
    setter: React.Dispatch<React.SetStateAction<T[]>>,
    index: number,
    update: Partial<T>,
  ) => setter((prev) => prev.map((item, i) => (i === index ? { ...item, ...update } : item)));

  // package helpers
  const addPackage = () =>
    setPackages((prev) => [
      ...prev,
      { name: "", price: "", description: "", deliveryDays: "", revisions: "", features: [{ text: "" }] },
    ]);

  const addPackageFeature = (pkgIndex: number) =>
    setPackages((prev) =>
      prev.map((p, i) => (i === pkgIndex ? { ...p, features: [...p.features, { text: "" }] } : p)),
    );

  const removePackageFeature = (pkgIndex: number, fIndex: number) =>
    setPackages((prev) =>
      prev.map((p, i) =>
        i === pkgIndex ? { ...p, features: p.features.filter((_, j) => j !== fIndex) } : p,
      ),
    );

  const updatePackageFeature = (pkgIndex: number, fIndex: number, text: string) =>
    setPackages((prev) =>
      prev.map((p, i) =>
        i === pkgIndex
          ? { ...p, features: p.features.map((f, j) => (j === fIndex ? { text } : f)) }
          : p,
      ),
    );

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex items-center gap-3">
        <Button variant="outline" size="icon" className="rounded-full" asChild>
          <Link href="/admin/featured-items">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Create Featured Item
          </h1>
          <p className="text-sm text-muted-foreground">
            Add a new project showcase
          </p>
        </div>
      </div>

      <form
        id="create-featured-item-form"
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          {/* ---- LEFT ---- */}
          <div className="space-y-6">
            {/* basic info */}
            <Card className="rounded-2xl border-blue-100">
              <CardHeader>
                <CardTitle>Basic Info</CardTitle>
              </CardHeader>
              <CardContent>
                <FieldGroup>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <form.Field name="slug">
                      {(field) => (
                        <Field>
                          <FieldLabel>Slug</FieldLabel>
                          <Input
                            value={field.state.value}
                            onChange={(e) => field.handleChange(e.target.value)}
                            placeholder="brand-identity-design"
                          />
                        </Field>
                      )}
                    </form.Field>

                    <form.Field name="category">
                      {(field) => (
                        <Field>
                          <FieldLabel>Category</FieldLabel>
                          <Input
                            value={field.state.value}
                            onChange={(e) => field.handleChange(e.target.value)}
                            placeholder="Brand Identity"
                          />
                        </Field>
                      )}
                    </form.Field>
                  </div>

                  <form.Field name="title">
                    {(field) => (
                      <Field>
                        <FieldLabel>Title</FieldLabel>
                        <Input
                          value={field.state.value}
                          onChange={(e) => field.handleChange(e.target.value)}
                          placeholder="Modern Brand Identity Design..."
                        />
                      </Field>
                    )}
                  </form.Field>

                  <form.Field name="shortDescription">
                    {(field) => (
                      <Field>
                        <FieldLabel>Short Description</FieldLabel>
                        <Input
                          value={field.state.value}
                          onChange={(e) => field.handleChange(e.target.value)}
                          placeholder="Brief one-liner..."
                        />
                      </Field>
                    )}
                  </form.Field>

                  <form.Field name="description">
                    {(field) => (
                      <Field>
                        <FieldLabel>Description</FieldLabel>
                        <Textarea
                          value={field.state.value}
                          onChange={(e) => field.handleChange(e.target.value)}
                          placeholder="Full description..."
                          className="min-h-[80px]"
                        />
                      </Field>
                    )}
                  </form.Field>

                  <form.Field name="longDescription">
                    {(field) => (
                      <Field>
                        <FieldLabel>Long Description (Markdown)</FieldLabel>
                        <Textarea
                          value={field.state.value}
                          onChange={(e) => field.handleChange(e.target.value)}
                          placeholder="Detailed with **bold** and - bullet points..."
                          className="min-h-[120px]"
                        />
                      </Field>
                    )}
                  </form.Field>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <form.Field name="image">
                      {(field) => (
                        <Field>
                          <FieldLabel>Main Image URL</FieldLabel>
                          <Input
                            value={field.state.value}
                            onChange={(e) => field.handleChange(e.target.value)}
                            placeholder="https://..."
                          />
                        </Field>
                      )}
                    </form.Field>

                    <form.Field name="serviceId">
                      {(field) => (
                        <Field>
                          <FieldLabel>Linked Service (Optional)</FieldLabel>
                          <select
                            value={field.state.value}
                            onChange={(e) => field.handleChange(e.target.value)}
                            className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                          >
                            <option value="">None</option>
                            {services.map((s) => (
                              <option key={s.id} value={s.id}>
                                {s.title}
                              </option>
                            ))}
                          </select>
                        </Field>
                      )}
                    </form.Field>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <form.Field name="rating">
                      {(field) => (
                        <Field>
                          <FieldLabel>Rating (0-5)</FieldLabel>
                          <Input
                            type="number"
                            step="0.1"
                            value={field.state.value}
                            onChange={(e) => field.handleChange(e.target.value)}
                            placeholder="4.9"
                          />
                        </Field>
                      )}
                    </form.Field>

                    <form.Field name="reviews">
                      {(field) => (
                        <Field>
                          <FieldLabel>Reviews Count</FieldLabel>
                          <Input
                            type="number"
                            value={field.state.value}
                            onChange={(e) => field.handleChange(e.target.value)}
                            placeholder="85"
                          />
                        </Field>
                      )}
                    </form.Field>
                  </div>
                </FieldGroup>
              </CardContent>
            </Card>

            {/* overview section */}
            <Card className="rounded-2xl border-blue-100">
              <CardHeader>
                <CardTitle>Project Details</CardTitle>
              </CardHeader>
              <CardContent>
                <FieldGroup>
                  <form.Field name="overview">
                    {(field) => (
                      <Field>
                        <FieldLabel>Overview</FieldLabel>
                        <Textarea
                          value={field.state.value}
                          onChange={(e) => field.handleChange(e.target.value)}
                          placeholder="Project overview..."
                          className="min-h-[80px]"
                        />
                      </Field>
                    )}
                  </form.Field>

                  <form.Field name="challenge">
                    {(field) => (
                      <Field>
                        <FieldLabel>Challenge</FieldLabel>
                        <Textarea
                          value={field.state.value}
                          onChange={(e) => field.handleChange(e.target.value)}
                          placeholder="What was the challenge?"
                          className="min-h-[60px]"
                        />
                      </Field>
                    )}
                  </form.Field>

                  <form.Field name="solution">
                    {(field) => (
                      <Field>
                        <FieldLabel>Solution</FieldLabel>
                        <Textarea
                          value={field.state.value}
                          onChange={(e) => field.handleChange(e.target.value)}
                          placeholder="How did you solve it?"
                          className="min-h-[60px]"
                        />
                      </Field>
                    )}
                  </form.Field>

                  <form.Field name="result">
                    {(field) => (
                      <Field>
                        <FieldLabel>Result</FieldLabel>
                        <Textarea
                          value={field.state.value}
                          onChange={(e) => field.handleChange(e.target.value)}
                          placeholder="What was the outcome?"
                          className="min-h-[60px]"
                        />
                      </Field>
                    )}
                  </form.Field>
                </FieldGroup>
              </CardContent>
            </Card>

            {/* features */}
            <Card className="rounded-2xl border-blue-100">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Features</CardTitle>
                <Button type="button" variant="outline" size="sm" className="rounded-xl" onClick={() => addItem(setFeatures, { text: "" })}>
                  <Plus className="mr-1.5 h-3.5 w-3.5" /> Add
                </Button>
              </CardHeader>
              <CardContent className="space-y-3">
                {features.map((f, i) => (
                  <div key={i} className="flex gap-2">
                    <Input value={f.text} onChange={(e) => updateItem(setFeatures, i, { text: e.target.value })} placeholder="Feature..." />
                    {features.length > 1 && (
                      <Button type="button" variant="outline" size="icon" className="shrink-0 rounded-xl border-rose-100 text-rose-600" onClick={() => removeItem(setFeatures, i)}>
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* technologies */}
            <Card className="rounded-2xl border-blue-100">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Technologies</CardTitle>
                <Button type="button" variant="outline" size="sm" className="rounded-xl" onClick={() => addItem(setTechnologies, { name: "" })}>
                  <Plus className="mr-1.5 h-3.5 w-3.5" /> Add
                </Button>
              </CardHeader>
              <CardContent className="space-y-3">
                {technologies.map((t, i) => (
                  <div key={i} className="flex gap-2">
                    <Input value={t.name} onChange={(e) => updateItem(setTechnologies, i, { name: e.target.value })} placeholder="Technology name..." />
                    {technologies.length > 1 && (
                      <Button type="button" variant="outline" size="icon" className="shrink-0 rounded-xl border-rose-100 text-rose-600" onClick={() => removeItem(setTechnologies, i)}>
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* gallery images */}
            <Card className="rounded-2xl border-blue-100">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Gallery Images</CardTitle>
                <Button type="button" variant="outline" size="sm" className="rounded-xl" onClick={() => addItem(setImages, { url: "" })}>
                  <Plus className="mr-1.5 h-3.5 w-3.5" /> Add
                </Button>
              </CardHeader>
              <CardContent className="space-y-3">
                {images.map((img, i) => (
                  <div key={i} className="flex gap-2">
                    <Input value={img.url} onChange={(e) => updateItem(setImages, i, { url: e.target.value })} placeholder="Image URL..." />
                    {images.length > 1 && (
                      <Button type="button" variant="outline" size="icon" className="shrink-0 rounded-xl border-rose-100 text-rose-600" onClick={() => removeItem(setImages, i)}>
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* packages */}
            <Card className="rounded-2xl border-blue-100">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Packages</CardTitle>
                <Button type="button" variant="outline" size="sm" className="rounded-xl" onClick={addPackage}>
                  <Plus className="mr-1.5 h-3.5 w-3.5" /> Add Package
                </Button>
              </CardHeader>
              <CardContent className="space-y-6">
                {packages.length === 0 && (
                  <p className="text-center text-sm text-muted-foreground">No packages added yet.</p>
                )}

                {packages.map((pkg, pkgIndex) => (
                  <div key={pkgIndex} className="space-y-4 rounded-2xl border border-blue-100 p-4">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold">Package #{pkgIndex + 1}</p>
                      <Button type="button" variant="outline" size="sm" className="rounded-xl border-rose-100 text-rose-600" onClick={() => removeItem(setPackages, pkgIndex)}>
                        <Trash2 className="mr-1.5 h-3.5 w-3.5" /> Remove
                      </Button>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <Input value={pkg.name} onChange={(e) => updateItem(setPackages, pkgIndex, { name: e.target.value })} placeholder="Name (Basic)" />
                      <Input type="number" value={pkg.price} onChange={(e) => updateItem(setPackages, pkgIndex, { price: e.target.value })} placeholder="Price" />
                    </div>

                    <Input value={pkg.description} onChange={(e) => updateItem(setPackages, pkgIndex, { description: e.target.value })} placeholder="Description" />

                    <div className="grid gap-3 sm:grid-cols-2">
                      <Input type="number" value={pkg.deliveryDays} onChange={(e) => updateItem(setPackages, pkgIndex, { deliveryDays: e.target.value })} placeholder="Delivery days" />
                      <Input type="number" value={pkg.revisions} onChange={(e) => updateItem(setPackages, pkgIndex, { revisions: e.target.value })} placeholder="Revisions" />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-medium text-muted-foreground">Package Features</p>
                        <Button type="button" variant="ghost" size="sm" className="h-7 text-xs" onClick={() => addPackageFeature(pkgIndex)}>
                          <Plus className="mr-1 h-3 w-3" /> Add
                        </Button>
                      </div>

                      {pkg.features.map((f, fIndex) => (
                        <div key={fIndex} className="flex gap-2">
                          <Input value={f.text} onChange={(e) => updatePackageFeature(pkgIndex, fIndex, e.target.value)} placeholder="Feature..." className="h-9 text-sm" />
                          <Button type="button" variant="ghost" size="icon" className="h-9 w-9 shrink-0 text-rose-500" onClick={() => removePackageFeature(pkgIndex, fIndex)}>
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* ---- RIGHT (publish) ---- */}
          <div className="lg:sticky lg:top-24">
            <Card className="rounded-2xl border-blue-100">
              <CardContent className="space-y-4 p-6">
                <h3 className="text-lg font-semibold">Publish</h3>
                <p className="text-sm text-muted-foreground">
                  Review and create your featured item.
                </p>

                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>Features: {features.filter((f) => f.text.trim()).length}</p>
                  <p>Technologies: {technologies.filter((t) => t.name.trim()).length}</p>
                  <p>Images: {images.filter((img) => img.url.trim()).length}</p>
                  <p>Packages: {packages.length}</p>
                </div>

                <form.Subscribe selector={(state) => ({ isSubmitting: state.isSubmitting })}>
                  {({ isSubmitting }) => (
                    <Button type="submit" form="create-featured-item-form" disabled={isSubmitting} className="w-full rounded-2xl">
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Creating...
                        </>
                      ) : (
                        "Create Featured Item"
                      )}
                    </Button>
                  )}
                </form.Subscribe>
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
}