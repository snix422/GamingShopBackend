import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import {
  signInSchema,
  type SignInFormValues,
} from "../../../schemas/signInSchema";
import type { SignInFormType } from "../../../types/SignInFormType";
import Button from "../../buttons/Button";
import Input from "../../ui/Input";
import { authButtonClassName, authInputClassName } from "../AuthShell";

type LoginFormProps = {
  handleLogin: (data: SignInFormType) => void;
  loginError: string | null;
  isLoading: boolean;
};

const LoginForm = ({
  handleLogin,
  loginError,
  isLoading,
}: LoginFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInFormValues>({ resolver: zodResolver(signInSchema) });

  const onSubmit: SubmitHandler<SignInFormValues> = (data) => {
    handleLogin(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6" noValidate>
      <Input
        id="login-email"
        label="E-mail"
        type="email"
        autoComplete="email"
        placeholder="jan@kowalski.pl"
        error={errors.email?.message}
        className={authInputClassName}
        {...register("email")}
      />
      <Input
        id="login-password"
        label="Hasło"
        type="password"
        autoComplete="current-password"
        placeholder="Twoje hasło"
        error={errors.password?.message}
        className={authInputClassName}
        {...register("password")}
      />
      {loginError && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600" role="alert">
          {loginError}
        </p>
      )}
      <Button type="submit" className={authButtonClassName} isLoading={isLoading}>
        {isLoading ? "Logowanie..." : "Zaloguj się"}
      </Button>
    </form>
  );
};

export default LoginForm;
