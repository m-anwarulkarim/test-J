"use client";

import * as React from "react";
import { useForm } from "@tanstack/react-form";
import { Loader2 } from "lucide-react";
import * as z from "zod";
import { toast } from "sonner";

import { ProjectAction } from "@/actions/project.action";
import { useEmployees } from "@/hooks/useEmployees";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FieldGroup } from "@/components/ui/field";
import { EmployeeSelectField } from "./employee-select-field";

type Props = {
  projectId: string;
  currentEmployeeId?: string | null;
  onSuccess?: () => Promise<void> | void;
};

const assignEmployeeSchema = z.object({
  assignedEmployeeId: z.string().trim().min(1, "Please select an employee"),
});

export function AssignEmployeeForm({
  projectId,
  currentEmployeeId,
  onSuccess,
}: Props) {
  const { employees, loading, error, refetch } = useEmployees();

  const form = useForm({
    defaultValues: {
      assignedEmployeeId: currentEmployeeId || "",
    },
    validators: {
      onChange: assignEmployeeSchema,
      onSubmit: assignEmployeeSchema,
    },
    onSubmit: async ({ value }) => {
      const selectedEmployee = employees.find(
        (employee) => employee.id === value.assignedEmployeeId,
      );

      const result = await ProjectAction.assignEmployeeAction(projectId, {
        assignedEmployeeId: value.assignedEmployeeId.trim(),
      });

      if (!result.success) {
        toast.error(result.message || "Failed to assign employee");
        return;
      }

      toast.success(
        selectedEmployee
          ? `${selectedEmployee.name} assigned successfully`
          : "Employee assigned successfully",
      );

      if (onSuccess) {
        await onSuccess();
      }
    },
  });

  React.useEffect(() => {
    form.setFieldValue("assignedEmployeeId", currentEmployeeId || "");
  }, [currentEmployeeId, form]);

  return (
    <Card className="w-full rounded-2xl">
      <CardHeader>
        <CardTitle>Assign Employee</CardTitle>
        <CardDescription>
          Select an active employee and assign this project.
        </CardDescription>
      </CardHeader>

      <CardContent>
        {loading ? (
          <div className="flex min-h-[120px] items-center justify-center rounded-2xl border">
            <Loader2 className="h-5 w-5 animate-spin" />
          </div>
        ) : error ? (
          <div className="space-y-3 rounded-2xl border border-rose-200 bg-rose-50 p-4">
            <p className="text-sm text-rose-600">{error}</p>
            <Button type="button" variant="outline" onClick={refetch}>
              Try Again
            </Button>
          </div>
        ) : (
          <form
            id="assign-employee-form"
            onSubmit={(e) => {
              e.preventDefault();
              e.stopPropagation();
              form.handleSubmit();
            }}
          >
            <FieldGroup>
              <form.Field name="assignedEmployeeId">
                {(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;

                  return (
                    <EmployeeSelectField
                      employees={employees}
                      value={field.state.value}
                      onChange={field.handleChange}
                      onBlur={field.handleBlur}
                      isInvalid={isInvalid}
                      error={field.state.meta.errors}
                    />
                  );
                }}
              </form.Field>
            </FieldGroup>
          </form>
        )}
      </CardContent>

      <CardFooter className="flex gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            form.setFieldValue("assignedEmployeeId", currentEmployeeId || "");
            toast.info("Assignment form reset");
          }}
          disabled={loading}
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
              form="assign-employee-form"
              disabled={isSubmitting || loading || employees.length === 0}
              className="flex-1 rounded-xl"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Assigning...
                </>
              ) : (
                "Assign Employee"
              )}
            </Button>
          )}
        </form.Subscribe>
      </CardFooter>
    </Card>
  );
}
