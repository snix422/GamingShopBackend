import { Search } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { cn } from "../utils/cn";

type SearchBarProps = {
  id?: string;
  className?: string;
  onSearch?: () => void;
};

const SearchBar = ({
  id = "navbar-search",
  className,
  onSearch,
}: SearchBarProps) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const queryFromUrl = searchParams.get("query") ?? "";
  const [query, setQuery] = useState(queryFromUrl);

  useEffect(() => {
    setQuery(queryFromUrl);
  }, [queryFromUrl]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedQuery = query.trim();
    if (!trimmedQuery) return;

    navigate(`/search?query=${encodeURIComponent(trimmedQuery)}`);
    onSearch?.();
  };

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className={cn("relative w-full", className)}
    >
      <label htmlFor={id} className="sr-only">
        Wyszukaj koszulkę
      </label>
      <Search
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
        aria-hidden="true"
      />
      <input
        id={id}
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Szukaj koszulki..."
        autoComplete="off"
        className="h-11 w-full rounded-xl border border-gray-300 bg-white py-2 pl-10 pr-24 text-sm text-gray-900 placeholder:text-gray-400 shadow-sm transition-all duration-200 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
      />
      <button
        type="submit"
        className="absolute right-1.5 top-1/2 inline-flex h-8 -translate-y-1/2 items-center rounded-lg bg-emerald-600 px-3 text-xs font-medium text-white transition-all duration-200 hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
      >
        Szukaj
      </button>
    </form>
  );
};

export default SearchBar;
