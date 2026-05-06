"use client";

import { useState } from "react";
import { useForm } from "@tanstack/react-form";
import { Gift, Loader2 } from "lucide-react";
import * as z from "zod";
import { toast } from "sonner";

import { OfferAction } from "@/actions/offer.action";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type Props = {
  clientId: string;
  clientName?: string;
  triggerVariant?: "default" | "outline" | "ghost";
  triggerSize?: "default" | "sm" | "lg" | "icon";
  triggerClassName?: string;
  onSuccess?: () => Promise<void> | void;
};

const createOfferSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Title is required")
    .max(150, "Title is too long"),
  description: z
    .string()
    .trim()
    .min(1, "Description is required")
    .max(2000, "Description is too long"),
  price: z
    .string()
    .trim()
    .min(1, "Price is required")
    .refine((value) => !Number.isNaN(Number(value)) && Number(value) > 0, {
      message: "Price must be a valid positive number",
    }),
  deliveryDays: z
    .string()
    .trim()
    .min(1, "Delivery days is required")
    .refine((value) => !Number.isNaN(Number(value)) && Number(value) > 0, {
      message: "Delivery days must be a valid positive number",
    }),
  revisions: z
    .string()
    .trim()
    .refine(
      (value) =>
        value === "" || (!Number.isNaN(Number(value)) && Number(value) >= 0),
      {
        message: "Revisions must be a valid number",
      },
    ),
  note: z.string().trim(),
  expiresAt: z
    .string()
    .refine(
      (value) => value === "" || !Number.isNaN(new Date(value).getTime()),
      {
        message: "Invalid expiry date",
      },
    )
    .refine((value) => value === "" || new Date(value).getTime() > Date.now(), {
      message: "Expiry must be a future date",
    }),
});

export function CreateOfferDialog({
  clientId,
  clientName,
  triggerVariant = "outline",
  triggerSize = "sm",
  triggerClassName = "",
  onSuccess,
}: Props) {
  const [open, setOpen] = useState(false);

  const form = useForm({
    defaultValues: {
      title: "",
      description: "",
      price: "",
      deliveryDays: "",
      revisions: "",
      note: "",
      expiresAt: "",
    },
    validators: {
      onChange: createOfferSchema,
      onSubmit: createOfferSchema,
    },
    onSubmit: async ({ value }) => {
      const result = await OfferAction.createOfferAction({
        clientId,
        title: value.title.trim(),
        description: value.description.trim(),
        price: Number(value.price),
        deliveryDays: Number(value.deliveryDays),
        revisions:
          value.revisions.trim() === "" ? undefined : Number(value.revisions),
        note: value.note.trim() || undefined,
        expiresAt: value.expiresAt || undefined,
      });

      if (!result.success) {
        toast.error(result.message || "Failed to create offer");
        return;
      }

      toast.success(
        clientName
          ? `Offer sent to ${clientName}`
          : "Offer created successfully",
      );

      form.reset();
      setOpen(false);

      if (onSuccess) {
        await onSuccess();
      }
    },
  });

  const handleOpenChange = (value: boolean) => {
    setOpen(value);
    if (!value) {
      form.reset();
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button
          variant={triggerVariant}
          size={triggerSize}
          className={`rounded-2xl ${triggerClassName}`}
        >
          <Gift className="mr-2 h-4 w-4" />
          Create Offer
        </Button>
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[550px]">
        <DialogHeader>
          <DialogTitle className="text-xl">Create Offer</DialogTitle>
          <DialogDescription>
            {clientName
              ? `Send an offer to ${clientName}`
              : "Create and send a new offer to this client."}
          </DialogDescription>
        </DialogHeader>

        {/* client info badge */}
        {clientName && (
          <div className="rounded-xl border border-blue-100 bg-blue-50/50 px-4 py-2.5">
            <p className="text-[11px] text-muted-foreground">Sending to</p>
            <p className="text-sm font-medium">{clientName}</p>
          </div>
        )}

        <form
          id="create-offer-dialog-form"
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
        >
          <FieldGroup>
            <form.Field name="title">
              {(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;

                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>Offer Title</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      placeholder="e.g. WordPress Business Website"
                      className="h-11"
                      aria-invalid={isInvalid}
                    />
                    {isInvalid ? (
                      <FieldError errors={field.state.meta.errors} />
                    ) : null}
                  </Field>
                );
              }}
            </form.Field>

            <form.Field name="description">
              {(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;

                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>Description</FieldLabel>
                    <Textarea
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      placeholder="Describe what's included in this offer..."
                      className="min-h-[100px]"
                      aria-invalid={isInvalid}
                    />
                    {isInvalid ? (
                      <FieldError errors={field.state.meta.errors} />
                    ) : null}
                  </Field>
                );
              }}
            </form.Field>

            <div className="grid gap-4 md:grid-cols-2">
              <form.Field name="price">
                {(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;

                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>Price ($)</FieldLabel>
                      <Input
                        id={field.name}
                        name={field.name}
                        type="number"
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        placeholder="500"
                        className="h-11"
                        aria-invalid={isInvalid}
                      />
                      {isInvalid ? (
                        <FieldError errors={field.state.meta.errors} />
                      ) : null}
                    </Field>
                  );
                }}
              </form.Field>

              <form.Field name="deliveryDays">
                {(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;

                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>
                        Delivery Days
                      </FieldLabel>
                      <Input
                        id={field.name}
                        name={field.name}
                        type="number"
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        placeholder="7"
                        className="h-11"
                        aria-invalid={isInvalid}
                      />
                      {isInvalid ? (
                        <FieldError errors={field.state.meta.errors} />
                      ) : null}
                    </Field>
                  );
                }}
              </form.Field>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <form.Field name="revisions">
                {(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;

                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>Revisions</FieldLabel>
                      <Input
                        id={field.name}
                        name={field.name}
                        type="number"
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        placeholder="Optional"
                        className="h-11"
                        aria-invalid={isInvalid}
                      />
                      {isInvalid ? (
                        <FieldError errors={field.state.meta.errors} />
                      ) : null}
                    </Field>
                  );
                }}
              </form.Field>

              <form.Field name="expiresAt">
                {(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;

                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>Expires At</FieldLabel>
                      <Input
                        id={field.name}
                        name={field.name}
                        type="datetime-local"
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        className="h-11"
                        aria-invalid={isInvalid}
                      />
                      {isInvalid ? (
                        <FieldError errors={field.state.meta.errors} />
                      ) : null}
                    </Field>
                  );
                }}
              </form.Field>
            </div>

            <form.Field name="note">
              {(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;

                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>
                      Additional Note
                    </FieldLabel>
                    <Textarea
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      placeholder="Optional note for the client..."
                      className="min-h-[80px]"
                      aria-invalid={isInvalid}
                    />
                    {isInvalid ? (
                      <FieldError errors={field.state.meta.errors} />
                    ) : null}
                  </Field>
                );
              }}
            </form.Field>
          </FieldGroup>
        </form>

        <div className="flex gap-3 pt-2">
          <Button
            type="button"
            variant="outline"
            className="rounded-2xl"
            onClick={() => {
              form.reset();
              toast.info("Form reset");
            }}
          >
            Reset
          </Button>

          <form.Subscribe
            selector={(state) => ({
              isSubmitting: state.isSubmitting,
            })}
          >
            {({ isSubmitting }) => (
              <Button
                type="submit"
                form="create-offer-dialog-form"
                disabled={isSubmitting}
                className="flex-1 rounded-2xl"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <Gift className="mr-2 h-4 w-4" />
                    Send Offer
                  </>
                )}
              </Button>
            )}
          </form.Subscribe>
        </div>
      </DialogContent>
    </Dialog>
  );
}
