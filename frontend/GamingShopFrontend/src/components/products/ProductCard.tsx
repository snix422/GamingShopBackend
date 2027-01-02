import Heading from "../Headings/Heading";
import { Link } from "react-router-dom";
import type { ProductType } from "../../types/Product";
import { getProductMinPrice } from "../../utils/getProductPrice";
import React from "react";

type ProductCardProps = {
  data: ProductType;
};

const ProductCard: React.FC<ProductCardProps> = ({ data }) => {
  //const { user } = useAuth();
  /*const { wishList, addToWishList, removeFromWishList } = useWishList(
    user?.id || 0,
  );*/
  //const existFav = wishList.some((item: ProductType) => item.id === data.id);

  return (
    <article className="group relative flex w-[min(100%,18rem)] flex-col overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md sm:w-64">
      <div className="relative aspect-[4/5] overflow-hidden bg-emerald-50">
        <img
          className="h-full w-full object-cover transition-all duration-200 group-hover:scale-105"
          src={data.imageUrl}
          alt={data.name}
        />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-4 sm:p-6">
        <div className="space-y-2">
          {data.teamName && (
            <p className="text-xs font-medium uppercase tracking-wide text-emerald-700">
              {data.teamName}
            </p>
          )}
          <Heading
            className="line-clamp-2 text-base font-semibold leading-snug text-gray-900 sm:text-lg"
            level={3}
          >
            {data.name}
          </Heading>
          <p className="text-lg font-semibold text-gray-900">
            od {getProductMinPrice(data).toFixed(2)} zł
          </p>
        </div>

        <Link
          to={`/products/${data.id}`}
          className="mt-auto inline-flex h-11 w-full items-center justify-center rounded-xl bg-emerald-600 px-6 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
        >
          Zobacz koszulkę
        </Link>
      </div>

      {/* {existFav ? (
        <FavoriteIcon
          onClick={() => removeFromWishList(data.id)}
          fontSize="large"
          className="absolute top-2 right-2 transition-all duration-300 ease-in-out hover:cursor-pointer text-red-500"
        />
      ) : (
        <FavoriteBorderIcon
          onClick={() =>
            addToWishList({
              ...data,
              userId: user?.id || 0,
            })
          }
          fontSize="large"
          className="absolute top-2 right-2 transition-all duration-300 ease-in-out hover:cursor-pointer"
        />
      )}
    </div>
  );
};)*/}
    </article>
  );
};

export default ProductCard;
