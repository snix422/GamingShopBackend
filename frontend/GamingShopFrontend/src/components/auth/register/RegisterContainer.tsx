i;
import React, { useState } from "react";
import type { SignUpType } from "../../../types/SignUpFormType";

const SignUpContainer = () => {
  const [registrationError, setRegistrationError] = useState<string | null>(
    null,
  );
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (formData: SignUpType) => {
    setIsLoading(true);
    setRegistrationError(null);
    try {
      console.log("test rejestracja");
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password,
      );
      const token = await getIdToken(userCredential.user);
    } catch (error) {
      if (error instanceof Error) {
        setRegistrationError(error.message);
      } else {
        setRegistrationError("Nieudało się zarejestrować. Nieoczekiwany błąd");
      }
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <main>
      <SignUpForm
        handleRegister={onSubmit}
        registrationError={registrationError}
        isLoading={isLoading}
      />
    </main>
  );
};

export default SignUpContainer;
