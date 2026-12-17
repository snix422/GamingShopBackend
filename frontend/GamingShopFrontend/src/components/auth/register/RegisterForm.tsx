import { useForm } from "react-hook-form";
import {
  signUpSchema,
  type SignUpFormValues,
} from "../../../schemas/signUpSchema";
import Button from "../../buttons/Button";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "../../ui/Input";

type SignUpProps = {
  handleRegister: (data: SignUpFormValues) => Promise<void> | void;
  registrationError: string | null;
  isLoading: boolean;
};

const RegisterForm: React.FC<SignUpProps> = ({
  handleRegister,
  registrationError,
  isLoading,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
  });

  return (
    <form onSubmit={handleSubmit(handleRegister)}>
      <Input
        label="E-mail"
        type="email"
        error={errors.email?.message}
        {...register("email")}
      />
      <Input
        label="Password"
        type="password"
        error={errors.password?.message}
        {...register("password")}
      />
      <Input
        label="Confirm Password"
        type="password"
        error={errors.confirmPassword?.message}
        {...register("confirmPassword")}
      />
      <Input
        label="Name"
        type="text"
        error={errors.firstName?.message}
        {...register("firstName")}
      />
      <Input
        label="LastName"
        type="text"
        error={errors.lastName?.message}
        {...register("lastName")}
      />
      <Input
        label="Phone"
        type="text"
        error={errors.phone?.message}
        {...register("phone")}
      />
      <Button type="submit" className="w-full mt-2" isLoading={isLoading}>
        {isLoading ? "Rejestracja..." : "Zaloguj się"}
      </Button>
      {registrationError && <p className="text-red-500">{registrationError}</p>}
    </form>
  );
};

export default RegisterForm;
