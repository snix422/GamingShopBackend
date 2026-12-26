import AuthShell from "../components/auth/AuthShell";
import RegisterContainer from "../components/auth/register/RegisterContainer";

const RegisterPage = () => {
  return (
    <AuthShell
      title="Załóż konto"
      description="Dołącz do FootballShop, aby zamawiać koszulki i śledzić swoje zamówienia."
      footerText="Masz już konto?"
      footerLinkLabel="Zaloguj się"
      footerLinkTo="/login"
      wide
    >
      <RegisterContainer />
    </AuthShell>
  );
};

export default RegisterPage;
