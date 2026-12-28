import React from "react";

interface CommentsListProps {
  loading: boolean;
  error: any;
  reviews: any[];
  viewFn: (d: any) => React.ReactNode;
}

const CommentsList: React.FC<CommentsListProps> = ({
  loading,
  error,
  reviews,
  viewFn,
}) => {
  if (error) {
    return (
      <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600" role="alert">
        {error instanceof Error
          ? error.message
          : "Wystąpił błąd podczas pobierania opinii"}
      </p>
    );
  }
  if (loading) {
    return (
      <div className="flex flex-col gap-4">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="h-24 animate-pulse rounded-2xl bg-emerald-50"
          />
        ))}
      </div>
    );
  }
  if (!reviews?.length) {
    return (
      <p className="text-sm text-gray-600">
        Ta koszulka nie ma jeszcze opinii. Bądź pierwszy i podziel się wrażeniami.
      </p>
    );
  }
  return (
    <div className="flex flex-col gap-4">
      {reviews.map((item: any) => viewFn(item))}
    </div>
  );
};

export default CommentsList;
