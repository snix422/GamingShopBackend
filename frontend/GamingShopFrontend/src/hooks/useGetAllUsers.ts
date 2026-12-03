import { useQuery } from "@tanstack/react-query";
import { getAllUsers } from "../api/auth/auth";

const useGetAllUsers = () => {
  const {
    data: users,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["users-query-key"],
    queryFn: getAllUsers,
  });

  return {
    users,
    isLoading,
    error,
  };
};

export default useGetAllUsers;
