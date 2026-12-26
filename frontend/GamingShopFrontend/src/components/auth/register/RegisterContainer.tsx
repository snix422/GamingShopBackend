import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import useAuth from "../../../hooks/useAuth";
import type { SignUpFormValues } from "../../../schemas/signUpSchema";
import RegisterForm from "./RegisterForm";

const RegisterContainer = () => {
  const { registerUser, registerIsLoading, registerError } = useAuth();
  const navigate = useNavigate();

  const onSubmit = (formData: SignUpFormValues) => {
    registerUser(formData, {
      onSuccess: () => {
        toast.success("Konto zostało utworzone. Możesz się zalogować.");
        navigate("/login");
      },
    });
  };

  const errorMessage =
    registerError?.response?.data?.message ||
    (registerError ? "Nie udało się zarejestrować. Spróbuj ponownie." : null);

  return (
    <RegisterForm
      handleRegister={onSubmit}
      registrationError={errorMessage}
      isLoading={registerIsLoading}
    />
  );
};

export default RegisterContainer;
