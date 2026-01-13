import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { personSchema, type PersonFormValues } from "../model/schema"

function Input({
  label,
  error,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string }) {
  return (
    <label className="grid gap-1 text-sm">
      <span className="text-gray-700">{label}</span>
      <input
        {...props}
        className="h-10 rounded-xl border border-gray-200 px-3 outline-none focus:border-gray-400"
      />
      {error && <span className="text-xs text-red-600">{error}</span>}
    </label>
  );
}

const PersonForm = ({
  defaultValues,
  onSubmit,
  submitting,
  submitText = "Сохранить",
}: {
  defaultValues?: Partial<PersonFormValues>;
  onSubmit: (values: PersonFormValues) => void | Promise<void>;
  submitting?: boolean;
  submitText?: string;
}) =>{
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PersonFormValues>({
    resolver: zodResolver(personSchema),
    defaultValues: { fullName: "", email: "", tel: "", ...defaultValues },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
      <Input
        label="ФИО"
        {...register("fullName")}
        error={errors.fullName?.message}
        placeholder="Например: Иванов Иван"
      />
      <Input
        label="Email"
        {...register("email")}
        error={errors.email?.message}
        placeholder="test@mail.com"
      />
      <Input
        label="Tel"
        {...register("tel")}
        error={errors.tel?.message}
        placeholder="+7 777 123-45-67"
      />

      <button
        type="submit"
        disabled={submitting}
        className="h-10 rounded-xl bg-black px-4 text-sm font-medium text-white hover:bg-black/90 disabled:opacity-50"
      >
        {submitting ? "Сохранение..." : submitText}
      </button>
    </form>
  );
}


export { PersonForm }
