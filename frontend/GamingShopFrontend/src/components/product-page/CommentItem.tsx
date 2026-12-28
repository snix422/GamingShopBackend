import React from "react";

interface CommentItemProps {
  data: any;
}

const CommentItem: React.FC<CommentItemProps> = ({ data }) => {
  const authorInitial = data.authorName?.at?.(0)?.toUpperCase() ?? "?";
  console.log(data, "data");

  return (
    <article className="rounded-2xl border border-emerald-100 bg-gray-50 p-4">
      <div className="mb-3 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-sm font-semibold text-white">
          {authorInitial}
        </span>
        <span className="text-sm font-medium text-gray-900">{data.authorName}</span>
      </div>
      <p className="text-sm leading-relaxed text-gray-600">{data.content}</p>
    </article>
  );
};

export default CommentItem;
