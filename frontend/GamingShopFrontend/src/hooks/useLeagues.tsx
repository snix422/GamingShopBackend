import { useQuery } from "@tanstack/react-query";
import { getLeagues } from "../api/getLeagues";

const useLeagues = () => {
  const { data: leagues, isLoading, error } = useQuery({
    queryKey: ["leagues"],
    queryFn: getLeagues,
  });
  return { leagues: leagues ?? [], isLoading, error };
};

export default useLeagues;
