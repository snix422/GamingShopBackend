import React from "react";
import {
  signInSchema,
  type SignInFormValues,
} from "../../../schemas/signInSchema";
import useAuth from "../../../hooks/useAuth";
import Button from "../../buttons/Button";
import type { SignInFormType } from "../../../types/SignInFormType";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "../../ui/Input";

type SignInProps = {
  handleLogin: (data: SignInFormType) => Promise<void> | void;
  loginError: string | null;
  isLoading: boolean;
};

const SignInForm: React.FC<SignInProps> = ({
  handleLogin,
  loginError,
  isLoading,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInFormValues>({ resolver: zodResolver(signInSchema) });

  const { login, loginIsLoading, loginError: authLoginError } = useAuth();

  const onSubmit: SubmitHandler<SignInFormValues> = async (data) => {
    await handleLogin(data);
  };

  console.log(loginError);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        id="E-mail"
        label="E-mail"
        type="email"
        placeholder="jan@kowalski.pl"
        error={errors.email?.message}
        {...register("email")}
      />
      <Input
        id="password"
        label="Hasło"
        type="password"
        placeholder="Write password..."
        error={errors.password?.message}
        {...register("password")}
      />
      <Button type="submit" className="w-full mt-2" isLoading={loginIsLoading}>
        {loginIsLoading ? "Logowanie..." : "Zaloguj się"}
      </Button>
      {loginError && <p className="text-red-500">{loginError}</p>}
    </form>
  );
};

export default SignInForm;
