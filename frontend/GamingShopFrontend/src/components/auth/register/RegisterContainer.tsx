import RegisterForm from "./RegisterForm";
import type { SignUpFormValues } from "../../../schemas/signUpSchema";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import useAuth from "../../../hooks/useAuth";

const SignUpContainer = () => {
  const { registerUser, registerIsLoading, registerError } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (formData: SignUpFormValues) => {
    try {
      await registerUser(formData);
      toast.success("Zarejestrowano pomyślnie!");
      navigate("/login");
    } catch (error) {
      console.error("Błąd rejestracji:", error);
    }
  };

  const errorMessage =
    registerError?.response?.data?.message ||
    (registerError ? "Nie udało się zarejestrować. Spróbuj ponownie." : null);

  return (
    <main>
      <RegisterForm
        handleRegister={onSubmit}
        registrationError={errorMessage}
        isLoading={registerIsLoading}
      />
    </main>
  );
};

export default SignUpContainer;
