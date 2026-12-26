import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import type { SignInFormType } from "../types/SignInFormType";
import type { BackendError } from "../types/api";
import { getCurrentUser, logOut, signIn, signUp } from "../api/auth/auth";
import type { ResponseLogin } from "../types/auth";
import type { SignUpFormValues } from "../schemas/signUpSchema";
import { toast } from "sonner";

const useAuth = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: user, isLoading: userIsLoading } = useQuery({
    queryKey: ["user"],
    queryFn: getCurrentUser,
    retry: false,
    staleTime: Infinity,
  });

  const loginMutation = useMutation<
    ResponseLogin,
    AxiosError<BackendError>,
    SignInFormType
  >({
    mutationFn: (dto: SignInFormType) => signIn(dto),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["user"] });

      navigate("/");
    },
    onError(error) {
      console.error("Nie udało się zalogować:", error);
    },
  });

  const registerMutation = useMutation<
    ResponseLogin,
    AxiosError<BackendError>,
    SignUpFormValues
  >({
    mutationFn: (dto: SignUpFormValues) => signUp(dto),
    onSuccess(data) {
      console.log(data);
    },
    onError(error) {
      console.error("Nie udało się zarejestrować:", error);
      toast.error(error.response?.data.message);
    },
  });

  const logOutMutation = useMutation({
    mutationFn: logOut,
    onSuccess() {
      toast.success("Wylogowano pomyślnie.");
      queryClient.setQueryData(["user"], null);
      navigate("/");
    },
    onError(error) {
      toast.error("Nie udało się wylogować");
      console.error("Nie udało się wylogować:", error);
    },
  });

  return {
    user,
    isAuthenticated: !!user,
    isAuthLoading: userIsLoading,

    login: loginMutation.mutate,
    loginIsLoading: loginMutation.isPending,
    loginError: loginMutation.error,

    registerUser: registerMutation.mutate,
    registerIsLoading: registerMutation.isPending,
    registerError: registerMutation.error,

    logOut: logOutMutation.mutate,
    logOutIsLoading: logOutMutation.isPending,
  };
};

export default useAuth;
