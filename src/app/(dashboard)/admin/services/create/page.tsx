"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "@tanstack/react-form";
import { z } from "zod";
import {
  ArrowLeft,
  Loader2,
  Plus,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ServiceAction } from "@/actions/Service.action";

// const featureSchema = z.object({
//   text: z.string().min(1, "Required"),
// });

// const packageFeatureSchema = z.object({
//   text: z.string().min(1, "Required"),
// });

// const packageSchema = z.object({
//   name: z.string().min(1, "Required"),
//   price: z.string().min(1, "Required"),
//   description: z.string().min(1, "Required"),
//   deliveryDays: z.string().min(1, "Required"),
//   revisions: z.string().min(1, "Required"),
//   features: z.array(packageFeatureSchema).optional().default([]),
// });

// const relatedPostSchema = z.object({
//   title: z.string().min(1, "Required"),
//   description: z.string().min(1, "Required"),
//   category: z.string().min(1, "Required"),
//   image: z.string().min(1, "Required"),
//   href: z.string().min(1, "Required"),
// });

const formSchema = z.object({
  slug: z.string().min(1, "Slug is required"),
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),

  longDescription: z.string(),
  icon: z.string(),
  image: z.string(),
  tag: z.string(),
  projects: z.string(),
});

type TFeature = { text: string };
type TPackageFeature = { text: string };
type TPackage = {
  name: string;
  price: string;
  description: string;
  deliveryDays: string;
  revisions: string;
  features: TPackageFeature[];
};
type TRelatedPost = {
  title: string;
  description: string;
  category: string;
  image: string;
  href: string;
};

export default function AdminCreateServicePage() {
  const router = useRouter();

  const [features, setFeatures] = useState<TFeature[]>([{ text: "" }]);
  const [packages, setPackages] = useState<TPackage[]>([]);
  const [relatedPosts, setRelatedPosts] = useState<TRelatedPost[]>([]);

  const form = useForm({
    defaultValues: {
      slug: "",
      title: "",
      description: "",
      longDescription: "",
      icon: "",
      image: "",
      tag: "",
      projects: "",
    },
    validators: {
      onSubmit : formSchema,
    },
    onSubmit: async ({ value }) => {
      const validFeatures = features.filter((f) => f.text.trim());
      const validPackages = packages.map((pkg) => ({
        name: pkg.name,
        price: Number(pkg.price),
        description: pkg.description,
        deliveryDays: Number(pkg.deliveryDays),
        revisions: Number(pkg.revisions),
        features: pkg.features.filter((f) => f.text.trim()),
      }));
      const validRelatedPosts = relatedPosts.filter((p) => p.title.trim());

      const result = await ServiceAction.createServiceAction({
        slug: value.slug.trim(),
        title: value.title.trim(),
        description: value.description.trim(),
        longDescription: value.longDescription?.trim() || undefined,
        icon: value.icon?.trim() || undefined,
        image: value.image?.trim() || undefined,
        tag: value.tag?.trim() || undefined,
        projects: value.projects?.trim() || undefined,
        features: validFeatures,
        packages: validPackages,
        relatedPosts: validRelatedPosts,
      });

      if (!result.success) {
        toast.error(result.message);
        return;
      }

      toast.success("Service created!");
      router.push("/admin/services");
    },
  });

  // ---- feature helpers ----
  const addFeature = () => setFeatures((prev) => [...prev, { text: "" }]);
  const removeFeature = (index: number) =>
    setFeatures((prev) => prev.filter((_, i) => i !== index));
  const updateFeature = (index: number, text: string) =>
    setFeatures((prev) =>
      prev.map((f, i) => (i === index ? { text } : f)),
    );

  // ---- package helpers ----
  const addPackage = () =>
    setPackages((prev) => [
      ...prev,
      {
        name: "",
        price: "",
        description: "",
        deliveryDays: "",
        revisions: "",
        features: [{ text: "" }],
      },
    ]);
  const removePackage = (index: number) =>
    setPackages((prev) => prev.filter((_, i) => i !== index));
  const updatePackage = (index: number, key: string, value: string) =>
    setPackages((prev) =>
      prev.map((p, i) => (i === index ? { ...p, [key]: value } : p)),
    );
  const addPackageFeature = (pkgIndex: number) =>
    setPackages((prev) =>
      prev.map((p, i) =>
        i === pkgIndex
          ? { ...p, features: [...p.features, { text: "" }] }
          : p,
      ),
    );
  const removePackageFeature = (pkgIndex: number, fIndex: number) =>
    setPackages((prev) =>
      prev.map((p, i) =>
        i === pkgIndex
          ? { ...p, features: p.features.filter((_, j) => j !== fIndex) }
          : p,
      ),
    );
  const updatePackageFeature = (
    pkgIndex: number,
    fIndex: number,
    text: string,
  ) =>
    setPackages((prev) =>
      prev.map((p, i) =>
        i === pkgIndex
          ? {
              ...p,
              features: p.features.map((f, j) =>
                j === fIndex ? { text } : f,
              ),
            }
          : p,
      ),
    );

  // ---- related post helpers ----
  const addRelatedPost = () =>
    setRelatedPosts((prev) => [
      ...prev,
      { title: "", description: "", category: "", image: "", href: "" },
    ]);
  const removeRelatedPost = (index: number) =>
    setRelatedPosts((prev) => prev.filter((_, i) => i !== index));
  const updateRelatedPost = (index: number, key: string, value: string) =>
    setRelatedPosts((prev) =>
      prev.map((p, i) => (i === index ? { ...p, [key]: value } : p)),
    );

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex items-center gap-3">
        <Button variant="outline" size="icon" className="rounded-full" asChild>
          <Link href="/admin/services">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Create Service</h1>
          <p className="text-sm text-muted-foreground">
            Add a new service category
          </p>
        </div>
      </div>

      <form
        id="create-service-form"
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        <div className="grid gap-6 lg:grid-cols-[1fr_400px]">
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
                            placeholder="web-development"
                          />
                        </Field>
                      )}
                    </form.Field>

                    <form.Field name="title">
                      {(field) => (
                        <Field>
                          <FieldLabel>Title</FieldLabel>
                          <Input
                            value={field.state.value}
                            onChange={(e) => field.handleChange(e.target.value)}
                            placeholder="Web Development"
                          />
                        </Field>
                      )}
                    </form.Field>
                  </div>

                  <form.Field name="description">
                    {(field) => (
                      <Field>
                        <FieldLabel>Short Description</FieldLabel>
                        <Textarea
                          value={field.state.value}
                          onChange={(e) => field.handleChange(e.target.value)}
                          placeholder="Brief description..."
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
                          placeholder="Detailed description with **bold** support..."
                          className="min-h-[120px]"
                        />
                      </Field>
                    )}
                  </form.Field>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <form.Field name="image">
                      {(field) => (
                        <Field>
                          <FieldLabel>Image URL</FieldLabel>
                          <Input
                            value={field.state.value}
                            onChange={(e) => field.handleChange(e.target.value)}
                            placeholder="https://..."
                          />
                        </Field>
                      )}
                    </form.Field>

                    <form.Field name="tag">
                      {(field) => (
                        <Field>
                          <FieldLabel>Tag</FieldLabel>
                          <Input
                            value={field.state.value}
                            onChange={(e) => field.handleChange(e.target.value)}
                            placeholder="Popular"
                          />
                        </Field>
                      )}
                    </form.Field>

                    <form.Field name="projects">
                      {(field) => (
                        <Field>
                          <FieldLabel>Projects Count</FieldLabel>
                          <Input
                            value={field.state.value}
                            onChange={(e) => field.handleChange(e.target.value)}
                            placeholder="120+ Projects"
                          />
                        </Field>
                      )}
                    </form.Field>
                  </div>
                </FieldGroup>
              </CardContent>
            </Card>

            {/* features */}
            <Card className="rounded-2xl border-blue-100">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Features</CardTitle>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="rounded-xl"
                  onClick={addFeature}
                >
                  <Plus className="mr-1.5 h-3.5 w-3.5" />
                  Add
                </Button>
              </CardHeader>
              <CardContent className="space-y-3">
                {features.map((feature, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      value={feature.text}
                      onChange={(e) => updateFeature(index, e.target.value)}
                      placeholder="Feature text..."
                    />
                    {features.length > 1 && (
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="shrink-0 rounded-xl border-rose-100 text-rose-600 hover:bg-rose-50"
                        onClick={() => removeFeature(index)}
                      >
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
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="rounded-xl"
                  onClick={addPackage}
                >
                  <Plus className="mr-1.5 h-3.5 w-3.5" />
                  Add Package
                </Button>
              </CardHeader>
              <CardContent className="space-y-6">
                {packages.length === 0 && (
                  <p className="text-center text-sm text-muted-foreground">
                    No packages added yet.
                  </p>
                )}

                {packages.map((pkg, pkgIndex) => (
                  <div
                    key={pkgIndex}
                    className="space-y-4 rounded-2xl border border-blue-100 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold">
                        Package #{pkgIndex + 1}
                      </p>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="rounded-xl border-rose-100 text-rose-600 hover:bg-rose-50"
                        onClick={() => removePackage(pkgIndex)}
                      >
                        <Trash2 className="mr-1.5 h-3.5 w-3.5" />
                        Remove
                      </Button>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <Input
                        value={pkg.name}
                        onChange={(e) =>
                          updatePackage(pkgIndex, "name", e.target.value)
                        }
                        placeholder="Package name (Basic)"
                      />
                      <Input
                        type="number"
                        value={pkg.price}
                        onChange={(e) =>
                          updatePackage(pkgIndex, "price", e.target.value)
                        }
                        placeholder="Price"
                      />
                    </div>

                    <Input
                      value={pkg.description}
                      onChange={(e) =>
                        updatePackage(pkgIndex, "description", e.target.value)
                      }
                      placeholder="Package description"
                    />

                    <div className="grid gap-3 sm:grid-cols-2">
                      <Input
                        type="number"
                        value={pkg.deliveryDays}
                        onChange={(e) =>
                          updatePackage(pkgIndex, "deliveryDays", e.target.value)
                        }
                        placeholder="Delivery days"
                      />
                      <Input
                        type="number"
                        value={pkg.revisions}
                        onChange={(e) =>
                          updatePackage(pkgIndex, "revisions", e.target.value)
                        }
                        placeholder="Revisions"
                      />
                    </div>

                    {/* package features */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-medium text-muted-foreground">
                          Package Features
                        </p>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="h-7 text-xs"
                          onClick={() => addPackageFeature(pkgIndex)}
                        >
                          <Plus className="mr-1 h-3 w-3" />
                          Add
                        </Button>
                      </div>

                      {pkg.features.map((f, fIndex) => (
                        <div key={fIndex} className="flex gap-2">
                          <Input
                            value={f.text}
                            onChange={(e) =>
                              updatePackageFeature(
                                pkgIndex,
                                fIndex,
                                e.target.value,
                              )
                            }
                            placeholder="Feature..."
                            className="h-9 text-sm"
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-9 w-9 shrink-0 text-rose-500"
                            onClick={() =>
                              removePackageFeature(pkgIndex, fIndex)
                            }
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* related posts */}
            <Card className="rounded-2xl border-blue-100">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Related Posts</CardTitle>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="rounded-xl"
                  onClick={addRelatedPost}
                >
                  <Plus className="mr-1.5 h-3.5 w-3.5" />
                  Add Post
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {relatedPosts.length === 0 && (
                  <p className="text-center text-sm text-muted-foreground">
                    No related posts added yet.
                  </p>
                )}

                {relatedPosts.map((post, index) => (
                  <div
                    key={index}
                    className="space-y-3 rounded-2xl border border-blue-100 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold">
                        Post #{index + 1}
                      </p>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="rounded-xl border-rose-100 text-rose-600"
                        onClick={() => removeRelatedPost(index)}
                      >
                        <Trash2 className="mr-1.5 h-3.5 w-3.5" />
                        Remove
                      </Button>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <Input
                        value={post.title}
                        onChange={(e) =>
                          updateRelatedPost(index, "title", e.target.value)
                        }
                        placeholder="Post title"
                      />
                      <Input
                        value={post.category}
                        onChange={(e) =>
                          updateRelatedPost(index, "category", e.target.value)
                        }
                        placeholder="Category"
                      />
                    </div>

                    <Textarea
                      value={post.description}
                      onChange={(e) =>
                        updateRelatedPost(index, "description", e.target.value)
                      }
                      placeholder="Post description"
                      className="min-h-[60px]"
                    />

                    <div className="grid gap-3 sm:grid-cols-2">
                      <Input
                        value={post.image}
                        onChange={(e) =>
                          updateRelatedPost(index, "image", e.target.value)
                        }
                        placeholder="Image URL"
                      />
                      <Input
                        value={post.href}
                        onChange={(e) =>
                          updateRelatedPost(index, "href", e.target.value)
                        }
                        placeholder="Link href"
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* ---- RIGHT (submit) ---- */}
          <div className="lg:sticky lg:top-24">
            <Card className="rounded-2xl border-blue-100">
              <CardContent className="space-y-4 p-6">
                <h3 className="text-lg font-semibold">Publish</h3>
                <p className="text-sm text-muted-foreground">
                  Review and create your service.
                </p>

                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>Features: {features.filter((f) => f.text.trim()).length}</p>
                  <p>Packages: {packages.length}</p>
                  <p>Related Posts: {relatedPosts.length}</p>
                </div>

                <form.Subscribe
                  selector={(state) => ({
                    isSubmitting: state.isSubmitting,
                  })}
                >
                  {({ isSubmitting }) => (
                    <Button
                      type="submit"
                      form="create-service-form"
                      disabled={isSubmitting}
                      className="w-full rounded-2xl"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Creating...
                        </>
                      ) : (
                        "Create Service"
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