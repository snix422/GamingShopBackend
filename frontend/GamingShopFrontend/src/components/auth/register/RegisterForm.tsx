import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  signUpSchema,
  type SignUpFormValues,
} from "../../../schemas/signUpSchema";
import Button from "../../buttons/Button";
import Input from "../../ui/Input";
import { authButtonClassName, authInputClassName } from "../AuthShell";

type RegisterFormProps = {
  handleRegister: (data: SignUpFormValues) => void;
  registrationError: string | null;
  isLoading: boolean;
};

const RegisterForm = ({
  handleRegister,
  registrationError,
  isLoading,
}: RegisterFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
  });

  return (
    <form
      onSubmit={handleSubmit(handleRegister)}
      className="flex flex-col gap-6"
      noValidate
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
        <Input
          id="register-first-name"
          label="Imię"
          type="text"
          autoComplete="given-name"
          placeholder="Jan"
          error={errors.firstName?.message}
          className={authInputClassName}
          {...register("firstName")}
        />
        <Input
          id="register-last-name"
          label="Nazwisko"
          type="text"
          autoComplete="family-name"
          placeholder="Kowalski"
          error={errors.lastName?.message}
          className={authInputClassName}
          {...register("lastName")}
        />
      </div>
      <Input
        id="register-email"
        label="E-mail"
        type="email"
        autoComplete="email"
        placeholder="jan@kowalski.pl"
        error={errors.email?.message}
        className={authInputClassName}
        {...register("email")}
      />
      <Input
        id="register-phone"
        label="Telefon"
        type="tel"
        autoComplete="tel"
        inputMode="numeric"
        placeholder="123456789"
        error={errors.phone?.message}
        className={authInputClassName}
        {...register("phone")}
      />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
        <Input
          id="register-password"
          label="Hasło"
          type="password"
          autoComplete="new-password"
          placeholder="Min. 6 znaków"
          error={errors.password?.message}
          className={authInputClassName}
          {...register("password")}
        />
        <Input
          id="register-confirm-password"
          label="Potwierdź hasło"
          type="password"
          autoComplete="new-password"
          placeholder="Powtórz hasło"
          error={errors.confirmPassword?.message}
          className={authInputClassName}
          {...register("confirmPassword")}
        />
      </div>
      {registrationError && (
        <p
          className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600"
          role="alert"
        >
          {registrationError}
        </p>
      )}
      <Button
        type="submit"
        className={authButtonClassName}
        isLoading={isLoading}
      >
        {isLoading ? "Rejestracja..." : "Załóż konto"}
      </Button>
    </form>
  );
};

export default RegisterForm;
