import useAuth from "../../../hooks/useAuth";
import type { SignInFormType } from "../../../types/SignInFormType";
import LoginForm from "./LoginForm";

const LoginContainer = () => {
  const { login, loginIsLoading, loginError } = useAuth();

  const handleLogin = (formData: SignInFormType) => {
    login(formData);
  };

  const errorMessage =
    loginError?.response?.data?.message ||
    (loginError ? "Nie udało się zalogować. Spróbuj ponownie." : null);

  return (
    <LoginForm
      handleLogin={handleLogin}
      loginError={errorMessage}
      isLoading={loginIsLoading}
    />
  );
};

export default LoginContainer;
