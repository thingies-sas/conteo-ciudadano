# Skill: Formularios con react-hook-form + Zod

## Dependencias
- `react-hook-form` - manejo de formularios
- `@hookform/resolvers` - conectores de validacion
- `zod` - schema de validacion

## Paso 1: Definir el modelo (Models/Form.model.ts)
```tsx
import { z } from "zod";

export const schema = z
  .object({
    name: z.string().min(1, "The name is required"),
    email: z.string().email("Invalid email").min(1, "Email is required"),
    password: z.string().min(6, "Min 6 characters"),
    confirmPassword: z.string().min(6, "Min 6 characters"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"], // Campo donde mostrar el error
  });

export type FormValues = z.infer<typeof schema>; // Tipo inferido del schema
```

## Paso 2: Input reutilizable (CustomInput.tsx)
```tsx
import { Control, Controller, FieldError } from "react-hook-form";
import { FormValues } from "../../Models";

interface Props {
  name: keyof FormValues;
  control: Control<FormValues>;
  label: string;
  type?: string;
  error?: FieldError;
}

const InputForm = ({ name, control, label, type, error }: Props) => {
  return (
    <div className="form-group">
      <label htmlFor={name}>{label}</label>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <input
            id={name}
            type={type}
            {...field}
            className={`form-control ${error ? "is-invalid" : ""}`}
          />
        )}
      />
      {error && <p className="error">{error.message}</p>}
    </div>
  );
};

export default InputForm;
```

## Paso 3: Formulario (CustomForm.tsx)
```tsx
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormValues, schema } from "../../Models";

const CustomForm = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onBlur", // Valida cuando el usuario sale del input
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <InputForm name="name" control={control} label="Name" type="text" error={errors.name} />
      <InputForm name="email" control={control} label="Email" type="email" error={errors.email} />
      <button type="submit">Submit</button>
    </form>
  );
};
```

## Modos de validacion
- `onBlur` - al salir del campo (recomendado)
- `onChange` - al escribir (mas agresivo)
- `onSubmit` - solo al enviar
- `all` - todos los anteriores
