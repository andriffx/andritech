"use client";

import { useId } from "react";
import { Select } from "@animate-ui/react/primitives/radix-ui/select";
import { Check } from "lucide-react";
import { ArrowDown } from "@/components/animate-ui/icons/arrow-down";

export function AdminSelect({ name, label, options, defaultValue }: {
  name: string;
  label: string;
  options: readonly string[];
  defaultValue: string;
}) {
  const id = useId();

  return (
    <div className="admin-field">
      <label htmlFor={id}>{label}</label>
      <Select.Root name={name} defaultValue={defaultValue}>
        <Select.Trigger id={id} className="category-select">
          <span className="category-select-label"><Select.Value placeholder={label} /></span>
          <Select.Icon asChild><ArrowDown size={14} aria-hidden="true" /></Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Content className="category-options" position="popper" sideOffset={5} collisionPadding={12}>
            <Select.Viewport className="category-options-viewport">
              {options.map((option) => (
                <Select.Item key={option} value={option} className="category-option">
                  <Select.ItemText>{option}</Select.ItemText>
                  <Select.ItemIndicator className="category-option-indicator"><Check size={15} /></Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.Viewport>
          </Select.Content>
        </Select.Portal>
      </Select.Root>
    </div>
  );
}
