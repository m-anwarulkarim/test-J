"use client";

import { useEffect, useState } from "react";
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
  shortDescription: z.string().min(1, "Required"),
  description: z.string().min(1, "Required"),
  longDescription: z.string(),
  category: z.string().min(1, "Required"),
  image: z.string().min(1, "Required"),
  overview: z.string().min(1, "Required"),
  challenge: z.string().min(1, "Required"),
  solution: z.string().min(1, "Required"),
  result: z.string().min(1, "Required"),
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

type Props = {
  itemId: string;
};

export default function AdminEditFeaturedItemPage({ itemId }: Props) {
  const router = useRouter();
  const { services } = useServices();
  const [pageLoading, setPageLoading] = useState(true);
  const [pageError, setPageError] = useState("");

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
      const result = await FeaturedItemAction.updateFeaturedItemAction(itemId, {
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

      toast.success("Featured item updated!");
      router.push("/admin/featured-items");
    },
  });

  // ---- load existing data ----
  useEffect(() => {
    const loadItem = async () => {
      setPageLoading(true);
      setPageError("");

      const result = await FeaturedItemAction.getAllFeaturedItemsAction(undefined, true);

      if (!result.success) {
        setPageError(result.message);
        setPageLoading(false);
        return;
      }

      const item = result.data.find((i) => i.id === itemId);

      if (!item) {
        setPageError("Featured item not found");
        setPageLoading(false);
        return;
      }

      form.setFieldValue("slug", item.slug);
      form.setFieldValue("serviceId", item.serviceId || "");
      form.setFieldValue("title", item.title);
      form.setFieldValue("shortDescription", item.shortDescription);
      form.setFieldValue("description", item.description);
      form.setFieldValue("longDescription", item.longDescription || "");
      form.setFieldValue("category", item.category);
      form.setFieldValue("image", item.image);
      form.setFieldValue("overview", item.overview);
      form.setFieldValue("challenge", item.challenge);
      form.setFieldValue("solution", item.solution);
      form.setFieldValue("result", item.result);
      form.setFieldValue("rating", item.rating ? String(item.rating) : "");
      form.setFieldValue("reviews", item.reviews ? String(item.reviews) : "");

      setFeatures(
        item.features.length > 0
          ? item.features.map((f) => ({ text: f.text }))
          : [{ text: "" }],
      );

      setTechnologies(
        item.technologies.length > 0
          ? item.technologies.map((t) => ({ name: t.name }))
          : [{ name: "" }],
      );

      setImages(
        item.images.length > 0
          ? item.images.map((img) => ({ url: img.url }))
          : [{ url: "" }],
      );

      setPackages(
        item.packages.map((pkg) => ({
          name: pkg.name,
          price: String(pkg.price),
          description: pkg.description,
          deliveryDays: String(pkg.deliveryDays),
          revisions: String(pkg.revisions),
          features:
            pkg.features.length > 0
              ? pkg.features.map((f) => ({ text: f.text }))
              : [{ text: "" }],
        })),
      );

      setPageLoading(false);
    };

    loadItem();
  }, [itemId]);

  // ---- array helpers ----
  const addItem = <T,>(setter: React.Dispatch<React.SetStateAction<T[]>>, item: T) =>
    setter((prev) => [...prev, item]);
  const removeItem = <T,>(setter: React.Dispatch<React.SetStateAction<T[]>>, index: number) =>
    setter((prev) => prev.filter((_, i) => i !== index));
  const updateItemField = <T,>(
    setter: React.Dispatch<React.SetStateAction<T[]>>,
    index: number,
    update: Partial<T>,
  ) => setter((prev) => prev.map((item, i) => (i === index ? { ...item, ...update } : item)));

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

  if (pageLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  if (pageError) {
    return (
      <div className="space-y-4 p-4 md:p-6">
        <Card className="rounded-2xl border-rose-200 bg-rose-50">
          <CardContent className="p-4 text-sm text-rose-600">{pageError}</CardContent>
        </Card>
        <Button variant="outline" asChild>
          <Link href="/admin/featured-items">Back to Featured Items</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex items-center gap-3">
        <Button variant="outline" size="icon" className="rounded-full" asChild>
          <Link href="/admin/featured-items">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Edit Featured Item</h1>
          <p className="text-sm text-muted-foreground">Update project showcase details</p>
        </div>
      </div>

      <form
        id="edit-featured-item-form"
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          <div className="space-y-6">
            {/* basic info */}
            <Card className="rounded-2xl border-blue-100">
              <CardHeader><CardTitle>Basic Info</CardTitle></CardHeader>
              <CardContent>
                <FieldGroup>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <form.Field name="slug">
                      {(field) => (<Field><FieldLabel>Slug</FieldLabel><Input value={field.state.value} onChange={(e) => field.handleChange(e.target.value)} /></Field>)}
                    </form.Field>
                    <form.Field name="category">
                      {(field) => (<Field><FieldLabel>Category</FieldLabel><Input value={field.state.value} onChange={(e) => field.handleChange(e.target.value)} /></Field>)}
                    </form.Field>
                  </div>
                  <form.Field name="title">
                    {(field) => (<Field><FieldLabel>Title</FieldLabel><Input value={field.state.value} onChange={(e) => field.handleChange(e.target.value)} /></Field>)}
                  </form.Field>
                  <form.Field name="shortDescription">
                    {(field) => (<Field><FieldLabel>Short Description</FieldLabel><Input value={field.state.value} onChange={(e) => field.handleChange(e.target.value)} /></Field>)}
                  </form.Field>
                  <form.Field name="description">
                    {(field) => (<Field><FieldLabel>Description</FieldLabel><Textarea value={field.state.value} onChange={(e) => field.handleChange(e.target.value)} className="min-h-[80px]" /></Field>)}
                  </form.Field>
                  <form.Field name="longDescription">
                    {(field) => (<Field><FieldLabel>Long Description (Markdown)</FieldLabel><Textarea value={field.state.value} onChange={(e) => field.handleChange(e.target.value)} className="min-h-[120px]" /></Field>)}
                  </form.Field>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <form.Field name="image">
                      {(field) => (<Field><FieldLabel>Main Image URL</FieldLabel><Input value={field.state.value} onChange={(e) => field.handleChange(e.target.value)} /></Field>)}
                    </form.Field>
                    <form.Field name="serviceId">
                      {(field) => (
                        <Field>
                          <FieldLabel>Linked Service</FieldLabel>
                          <select value={field.state.value} onChange={(e) => field.handleChange(e.target.value)} className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm">
                            <option value="">None</option>
                            {services.map((s) => (<option key={s.id} value={s.id}>{s.title}</option>))}
                          </select>
                        </Field>
                      )}
                    </form.Field>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <form.Field name="rating">
                      {(field) => (<Field><FieldLabel>Rating</FieldLabel><Input type="number" step="0.1" value={field.state.value} onChange={(e) => field.handleChange(e.target.value)} /></Field>)}
                    </form.Field>
                    <form.Field name="reviews">
                      {(field) => (<Field><FieldLabel>Reviews</FieldLabel><Input type="number" value={field.state.value} onChange={(e) => field.handleChange(e.target.value)} /></Field>)}
                    </form.Field>
                  </div>
                </FieldGroup>
              </CardContent>
            </Card>

            {/* project details */}
            <Card className="rounded-2xl border-blue-100">
              <CardHeader><CardTitle>Project Details</CardTitle></CardHeader>
              <CardContent>
                <FieldGroup>
                  <form.Field name="overview">
                    {(field) => (<Field><FieldLabel>Overview</FieldLabel><Textarea value={field.state.value} onChange={(e) => field.handleChange(e.target.value)} className="min-h-[80px]" /></Field>)}
                  </form.Field>
                  <form.Field name="challenge">
                    {(field) => (<Field><FieldLabel>Challenge</FieldLabel><Textarea value={field.state.value} onChange={(e) => field.handleChange(e.target.value)} className="min-h-[60px]" /></Field>)}
                  </form.Field>
                  <form.Field name="solution">
                    {(field) => (<Field><FieldLabel>Solution</FieldLabel><Textarea value={field.state.value} onChange={(e) => field.handleChange(e.target.value)} className="min-h-[60px]" /></Field>)}
                  </form.Field>
                  <form.Field name="result">
                    {(field) => (<Field><FieldLabel>Result</FieldLabel><Textarea value={field.state.value} onChange={(e) => field.handleChange(e.target.value)} className="min-h-[60px]" /></Field>)}
                  </form.Field>
                </FieldGroup>
              </CardContent>
            </Card>

            {/* features */}
            <Card className="rounded-2xl border-blue-100">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Features</CardTitle>
                <Button type="button" variant="outline" size="sm" className="rounded-xl" onClick={() => addItem(setFeatures, { text: "" })}><Plus className="mr-1.5 h-3.5 w-3.5" /> Add</Button>
              </CardHeader>
              <CardContent className="space-y-3">
                {features.map((f, i) => (
                  <div key={i} className="flex gap-2">
                    <Input value={f.text} onChange={(e) => updateItemField(setFeatures, i, { text: e.target.value })} placeholder="Feature..." />
                    {features.length > 1 && (
                      <Button type="button" variant="outline" size="icon" className="shrink-0 rounded-xl border-rose-100 text-rose-600" onClick={() => removeItem(setFeatures, i)}><Trash2 className="h-3.5 w-3.5" /></Button>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* technologies */}
            <Card className="rounded-2xl border-blue-100">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Technologies</CardTitle>
                <Button type="button" variant="outline" size="sm" className="rounded-xl" onClick={() => addItem(setTechnologies, { name: "" })}><Plus className="mr-1.5 h-3.5 w-3.5" /> Add</Button>
              </CardHeader>
              <CardContent className="space-y-3">
                {technologies.map((t, i) => (
                  <div key={i} className="flex gap-2">
                    <Input value={t.name} onChange={(e) => updateItemField(setTechnologies, i, { name: e.target.value })} placeholder="Technology..." />
                    {technologies.length > 1 && (
                      <Button type="button" variant="outline" size="icon" className="shrink-0 rounded-xl border-rose-100 text-rose-600" onClick={() => removeItem(setTechnologies, i)}><Trash2 className="h-3.5 w-3.5" /></Button>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* gallery images */}
            <Card className="rounded-2xl border-blue-100">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Gallery Images</CardTitle>
                <Button type="button" variant="outline" size="sm" className="rounded-xl" onClick={() => addItem(setImages, { url: "" })}><Plus className="mr-1.5 h-3.5 w-3.5" /> Add</Button>
              </CardHeader>
              <CardContent className="space-y-3">
                {images.map((img, i) => (
                  <div key={i} className="flex gap-2">
                    <Input value={img.url} onChange={(e) => updateItemField(setImages, i, { url: e.target.value })} placeholder="Image URL..." />
                    {images.length > 1 && (
                      <Button type="button" variant="outline" size="icon" className="shrink-0 rounded-xl border-rose-100 text-rose-600" onClick={() => removeItem(setImages, i)}><Trash2 className="h-3.5 w-3.5" /></Button>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* packages */}
            <Card className="rounded-2xl border-blue-100">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Packages</CardTitle>
                <Button type="button" variant="outline" size="sm" className="rounded-xl" onClick={addPackage}><Plus className="mr-1.5 h-3.5 w-3.5" /> Add Package</Button>
              </CardHeader>
              <CardContent className="space-y-6">
                {packages.length === 0 && (<p className="text-center text-sm text-muted-foreground">No packages.</p>)}
                {packages.map((pkg, pkgIndex) => (
                  <div key={pkgIndex} className="space-y-4 rounded-2xl border border-blue-100 p-4">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold">Package #{pkgIndex + 1}</p>
                      <Button type="button" variant="outline" size="sm" className="rounded-xl border-rose-100 text-rose-600" onClick={() => removeItem(setPackages, pkgIndex)}><Trash2 className="mr-1.5 h-3.5 w-3.5" /> Remove</Button>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <Input value={pkg.name} onChange={(e) => updateItemField(setPackages, pkgIndex, { name: e.target.value })} placeholder="Name" />
                      <Input type="number" value={pkg.price} onChange={(e) => updateItemField(setPackages, pkgIndex, { price: e.target.value })} placeholder="Price" />
                    </div>
                    <Input value={pkg.description} onChange={(e) => updateItemField(setPackages, pkgIndex, { description: e.target.value })} placeholder="Description" />
                    <div className="grid gap-3 sm:grid-cols-2">
                      <Input type="number" value={pkg.deliveryDays} onChange={(e) => updateItemField(setPackages, pkgIndex, { deliveryDays: e.target.value })} placeholder="Delivery days" />
                      <Input type="number" value={pkg.revisions} onChange={(e) => updateItemField(setPackages, pkgIndex, { revisions: e.target.value })} placeholder="Revisions" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-medium text-muted-foreground">Package Features</p>
                        <Button type="button" variant="ghost" size="sm" className="h-7 text-xs" onClick={() => addPackageFeature(pkgIndex)}><Plus className="mr-1 h-3 w-3" /> Add</Button>
                      </div>
                      {pkg.features.map((f, fIndex) => (
                        <div key={fIndex} className="flex gap-2">
                          <Input value={f.text} onChange={(e) => updatePackageFeature(pkgIndex, fIndex, e.target.value)} placeholder="Feature..." className="h-9 text-sm" />
                          <Button type="button" variant="ghost" size="icon" className="h-9 w-9 shrink-0 text-rose-500" onClick={() => removePackageFeature(pkgIndex, fIndex)}><Trash2 className="h-3 w-3" /></Button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* RIGHT */}
          <div className="lg:sticky lg:top-24">
            <Card className="rounded-2xl border-blue-100">
              <CardContent className="space-y-4 p-6">
                <h3 className="text-lg font-semibold">Update</h3>
                <p className="text-sm text-muted-foreground">Save your changes.</p>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>Features: {features.filter((f) => f.text.trim()).length}</p>
                  <p>Technologies: {technologies.filter((t) => t.name.trim()).length}</p>
                  <p>Images: {images.filter((img) => img.url.trim()).length}</p>
                  <p>Packages: {packages.length}</p>
                </div>
                <form.Subscribe selector={(state) => ({ isSubmitting: state.isSubmitting })}>
                  {({ isSubmitting }) => (
                    <Button type="submit" form="edit-featured-item-form" disabled={isSubmitting} className="w-full rounded-2xl">
                      {isSubmitting ? (<><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Updating...</>) : "Update Featured Item"}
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