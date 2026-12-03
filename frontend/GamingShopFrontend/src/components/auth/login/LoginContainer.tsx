import { useNavigate } from "react-router-dom";
import type { SignInFormType } from "../../../types/SignInFormType";
import { useState } from "react";
import SignInForm from "./LoginForm";

const LoginContainer = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleLogin = async (formData: SignInFormType) => {
    setIsLoading(true);
    setLoginError(null);
    try {
      await signInWithEmailAndPassword(auth, formData.email, formData.password);
      setLoginError(null);
      toast.success("Zalogowano pomyślnie");
      navigate("/");
    } catch (error) {
      if (error instanceof Error) {
        setLoginError(error.message);
      } else {
        setLoginError("Nieudało się zalogować. Nieoczekiwany błąd");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="w-full h-[95vh] bg-blue-600">
      <SignInForm
        handleLogin={handleLogin}
        loginError={loginError}
        isLoading={isLoading}
      />
    </main>
  );
};

export default LoginContainer;
