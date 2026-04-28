import { useForm } from "@tanstack/react-form";

import {
  orderByOptions,
  printTypeOptions,
} from "@/features/books-discovery/model/search-filters";
import { Button } from "@/shared/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/shared/ui/select";

type SearchFiltersValues = {
  printType: "all" | "books" | "magazines";
  orderBy: "relevance" | "newest";
};

type SearchFiltersFormProps = {
  values: SearchFiltersValues;
  onChange: (values: SearchFiltersValues) => void;
};

export const SearchFiltersForm = ({
  values,
  onChange,
}: SearchFiltersFormProps) => {
  const form = useForm({
    defaultValues: values,
    onSubmit: ({ value }) => {
      onChange(value);
    },
  });

  return (
    <form
      className="grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]"
      onSubmit={(event) => {
        event.preventDefault();
        event.stopPropagation();
        void form.handleSubmit();
      }}
    >
      <form.Field
        name="printType"
        children={(field) => (
          <Select
            value={field.state.value}
            onValueChange={(value) =>
              field.handleChange(value as SearchFiltersValues["printType"])
            }
          >
            <SelectTrigger aria-label="Filtro por tipo de impressao" />
            <SelectContent>
              {printTypeOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />

      <form.Field
        name="orderBy"
        children={(field) => (
          <Select
            value={field.state.value}
            onValueChange={(value) =>
              field.handleChange(value as SearchFiltersValues["orderBy"])
            }
          >
            <SelectTrigger aria-label="Filtro por ordenacao" />
            <SelectContent>
              {orderByOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />

      <Button type="submit" variant="default">
        Aplicar filtros
      </Button>
    </form>
  );
};
