"use client";

import * as React from "react";
import { Check, ChevronsUpDown, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import type { TEmployeeOption } from "@/types/employee.types";

type Props = {
  employees: TEmployeeOption[];
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: ({ message?: string } | undefined)[];
  isInvalid?: boolean;
};

export function EmployeeSelectField({
  employees,
  value,
  onChange,
  onBlur,
  error,
  isInvalid,
}: Props) {
  const [open, setOpen] = React.useState(false);

  const selectedEmployee = employees.find((employee) => employee.id === value);

  return (
    <Field data-invalid={isInvalid}>
      <FieldLabel>Select Employee</FieldLabel>

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="outline"
            role="combobox"
            aria-expanded={open}
            aria-invalid={isInvalid}
            className="h-11 w-full justify-between rounded-xl"
            onBlur={onBlur}
          >
            {selectedEmployee ? (
              <div className="flex min-w-0 flex-col items-start text-left">
                <span className="truncate font-medium">
                  {selectedEmployee.name}
                </span>
                <span className="truncate text-xs text-muted-foreground">
                  {selectedEmployee.email ||
                    selectedEmployee.phone ||
                    "No contact"}
                </span>
              </div>
            ) : (
              <span className="text-muted-foreground">
                Search and select employee
              </span>
            )}

            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>

        <PopoverContent className="w-[360px] p-0" align="start">
          <Command>
            <div className="flex items-center border-b px-3">
              <Search className="mr-2 h-4 w-4 opacity-50" />
              <CommandInput placeholder="Search by name, email, phone..." />
            </div>

            <CommandList>
              <CommandEmpty>No employee found.</CommandEmpty>

              {employees.map((employee) => (
                <CommandItem
                  key={employee.id}
                  value={`${employee.name} ${employee.email ?? ""} ${employee.phone ?? ""}`}
                  onSelect={() => {
                    onChange(employee.id);
                    setOpen(false);
                  }}
                  className="flex items-start gap-3 py-3"
                >
                  <Check
                    className={`mt-0.5 h-4 w-4 ${
                      value === employee.id ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{employee.name}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {employee.email || "No email"}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {employee.phone || "No phone"}
                    </p>
                  </div>
                </CommandItem>
              ))}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      {isInvalid ? <FieldError errors={error} /> : null}
    </Field>
  );
}
