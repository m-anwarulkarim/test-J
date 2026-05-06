"use client";

import * as React from "react";
import { useForm } from "@tanstack/react-form";
import { Loader2 } from "lucide-react";
import * as z from "zod";
import { toast } from "sonner";

import { OfferAction } from "@/actions/offer.action";
import { ClientSelectField } from "@/components/admin/offers/client-select-field";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { TClientOption } from "@/types/client.types";

type Props = {
  clients: TClientOption[];
  onSuccess?: () => Promise<void> | void;
};

const createOfferSchema = z.object({
  clientId: z.string().trim().min(1, "Please select a client"),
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

export function CreateOfferForm({ clients, onSuccess }: Props) {
  const form = useForm({
    defaultValues: {
      clientId: "",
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
      const parsedPrice = Number(value.price);
      const parsedDeliveryDays = Number(value.deliveryDays);
      const parsedRevisions =
        value.revisions.trim() === "" ? undefined : Number(value.revisions);

      const selectedClient = clients.find(
        (client) => client.id === value.clientId,
      );

      const result = await OfferAction.createOfferAction({
        clientId: value.clientId.trim(),
        title: value.title.trim(),
        description: value.description.trim(),
        price: parsedPrice,
        deliveryDays: parsedDeliveryDays,
        revisions: parsedRevisions,
        note: value.note.trim() || undefined,
        expiresAt: value.expiresAt || undefined,
      });

      if (!result.success) {
        toast.error(result.message || "Failed to create offer");
        return;
      }

      toast.success(
        selectedClient
          ? `Offer sent to ${selectedClient.name}`
          : "Offer created successfully",
      );

      form.reset();

      if (onSuccess) {
        await onSuccess();
      }
    },
  });

  return (
    <Card className="w-full rounded-2xl">
      <CardHeader>
        <CardTitle>Create Offer</CardTitle>
        <CardDescription>
          Create and send a new offer to a client.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form
          id="create-offer-form"
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
        >
          <FieldGroup>
            <form.Field name="clientId">
              {(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;

                return (
                  <ClientSelectField
                    clients={clients}
                    value={field.state.value}
                    onChange={field.handleChange}
                    onBlur={field.handleBlur}
                    isInvalid={isInvalid}
                    error={field.state.meta.errors}
                  />
                );
              }}
            </form.Field>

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
                      placeholder="Offer title"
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
                      placeholder="Offer description"
                      className="min-h-[120px]"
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
                      <FieldLabel htmlFor={field.name}>Price</FieldLabel>
                      <Input
                        id={field.name}
                        name={field.name}
                        type="number"
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        placeholder="Price"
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
                        placeholder="Delivery days"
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
                        placeholder="Revisions (optional)"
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
                      placeholder="Additional note (optional)"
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
          </FieldGroup>
        </form>
      </CardContent>

      <CardFooter className="flex gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            form.reset();
            toast.info("Offer form reset");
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
              form="create-offer-form"
              disabled={isSubmitting}
              className="flex-1 rounded-xl"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating...
                </>
              ) : (
                "Create Offer"
              )}
            </Button>
          )}
        </form.Subscribe>
      </CardFooter>
    </Card>
  );
}
