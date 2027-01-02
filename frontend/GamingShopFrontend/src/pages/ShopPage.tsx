import useProducts from "../hooks/useProducts";

import { useMemo, useState } from "react";
import Heading from "../components/Headings/Heading";
import FilterSelect from "../components/products/FilterSelect";
import CategorySelect from "../components/products/CategorySelect";
import PriceSelect from "../components/products/PriceSelect";

import ProductCard from "../components/products/ProductCard";
import type { ProductType } from "../types/Product";
import ProductsList from "../components/products/ProductsList";
import useLeagues from "../hooks/useLeagues";
import { sortProductsByPrice } from "../utils/sortProductsByPrice";

const ShopPage = () => {
  const [selectedPrice, setSelectedPrice] = useState("");
  const [selectedLeague, setSelectedLeague] = useState("");
  const { isLoading, error, products } = useProducts(selectedPrice, selectedLeague);
  const { leagues } = useLeagues();

  const visibleProducts = useMemo(() => {
    const byLeague = selectedLeague
      ? products.filter((product) => (product.leagueName || "") === selectedLeague)
      : products;

    return sortProductsByPrice(byLeague, selectedPrice);
  }, [products, selectedLeague, selectedPrice]);

  const handleLeagueChange = (league: string) => {
    setSelectedLeague(league);
  };

  const handlePriceChange = (price: string) => {
    setSelectedPrice(price);
  };

  return (
    <main className="flex flex-col items-center gap-2 pt-12">
      <Heading className="text-3xl font-bold underline" level={2}>
        Katalog koszulek
      </Heading>
      <FilterSelect>
        <CategorySelect
          selectedCategory={selectedLeague}
          onChangeCategory={handleLeagueChange}
          leagues={leagues}
        />
        <PriceSelect
          selectedPrice={selectedPrice}
          onChangePrice={handlePriceChange}
        />
      </FilterSelect>
      <ProductsList
        products={visibleProducts}
        isLoading={isLoading}
        error={error}
        viewFn={(product: ProductType) => (
          <ProductCard key={product.id} data={product} />
        )}
      />
    </main>
  );
};

export default ShopPage;
