import AuthShell from "../components/auth/AuthShell";
import LoginContainer from "../components/auth/login/LoginContainer";

const LoginPage = () => {
  return (
    <AuthShell
      title="Zaloguj się"
      description="Wróć do FootballShop i kontynuuj zakupy koszulek sportowych."
      footerText="Nie masz konta?"
      footerLinkLabel="Załóż konto"
      footerLinkTo="/register"
    >
      <LoginContainer />
    </AuthShell>
  );
};

export default LoginPage;
