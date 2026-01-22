import React from "react"
import { FieldValues, UseControllerProps } from "react-hook-form"
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/presentation/components/ui/form"
import { Input, InputProps } from "@/presentation/components/ui/input"

type Props<T extends FieldValues> = InputProps &
  UseControllerProps<T> &
  {
    label: string
  }

export function FormInput<S extends FieldValues>({
  name,
  control,
  label,
  ...inputProps
}: Props<S>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => {
        return (
          <FormItem>
            <FormLabel>{label}</FormLabel>
            <FormControl>
              <Input
                {...inputProps}
                onChange={field.onChange}
                value={field.value}
                onBlur={field.onBlur}
                name={field.name}
                ref={field.ref}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )
      }}
    />
  )
}