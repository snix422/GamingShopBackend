import { useSearchParams } from "react-router-dom";
import useProductsByQuery from "../hooks/useProductsByQuery";

import Heading from "../components/Headings/Heading";

import ProductCard from "../components/products/ProductCard";
import SearchResultPlaceholder from "../components/placeholders/SearchResultPlaceholder";
import type { ProductType } from "../types/Product";
import ProductsList from "../components/products/ProductsList";

const SearchResultPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("query") || "";
  const { isLoading, error, results } = useProductsByQuery(query);

  console.log(results);

  if (isLoading) {
    return (
      <main className="flex min-h-[70vh] w-full flex-col items-center px-4 pt-12 sm:px-6">
        <SearchResultPlaceholder lines={4} />
      </main>
    );
  }

  if (results.length == 0) {
    return (
      <main className="flex min-h-[70vh] w-full flex-col items-center px-4 pt-12 sm:px-6">
        <h2 className="text-center text-2xl font-semibold text-gray-900 sm:text-3xl">
          Nie znaleźliśmy koszulek dla frazy: {query}
        </h2>
      </main>
    );
  }
  return (
    <main className="flex min-h-[70vh] w-full flex-col items-center px-4 pt-12 sm:px-6">
      <Heading className="text-3xl font-bold underline" level={1}>
        Wyniki wyszukiwania: {query}
      </Heading>
      <ProductsList
        products={results}
        isLoading={isLoading}
        error={error}
        viewFn={(r: ProductType) => <ProductCard key={r.id} data={r} />}
      />
    </main>
  );
};

export default SearchResultPage;
