import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { ReviewFormType } from "./CommentSection";
import React from "react";

interface ValidationRule {
  required?: string;
  minLength?: {
    value: number;
    message: string;
  };
  maxLength?: {
    value: number;
    message: string;
  };
  pattern?: {
    value: RegExp;
    message: string;
  };
}

interface FormValidation {
  [key: string]: ValidationRule;
}

interface AddCommentFormProps {
  onSubmit: (e?: React.BaseSyntheticEvent) => void;
  register: UseFormRegister<ReviewFormType>;
  errors: FieldErrors<ReviewFormType>;
  addReviewLoading: boolean;
  addReviewError: Error | null;
  buttonText: string;
  formValidation: FormValidation;
}

const AddCommentForm: React.FC<AddCommentFormProps> = ({
  onSubmit,
  register,
  errors,
  addReviewError,
  addReviewLoading,
  buttonText,
  formValidation,
}) => {
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <label htmlFor="product-review" className="sr-only">
        Opinia o koszulce
      </label>
      <textarea
        id="product-review"
        {...register("review", formValidation.review)}
        rows={4}
        placeholder="Napisz opinię o tej koszulce..."
        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 shadow-sm transition-all duration-200 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
      />
      {errors.review?.message ? (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600" role="alert">
          {errors.review.message}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={addReviewLoading}
        className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-emerald-600 px-6 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
      >
        {buttonText}
      </button>
    </form>
  );
};

export default AddCommentForm;
