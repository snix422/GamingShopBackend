import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Shirt } from "lucide-react";

type AuthShellProps = {
  title: string;
  description: string;
  footerText: string;
  footerLinkLabel: string;
  footerLinkTo: string;
  wide?: boolean;
  children: ReactNode;
};

const AuthShell = ({
  title,
  description,
  footerText,
  footerLinkLabel,
  footerLinkTo,
  wide = false,
  children,
}: AuthShellProps) => {
  return (
    <section className="flex h-full min-h-[70vh] w-full items-center justify-center bg-gray-50! px-4 py-10 sm:px-6 sm:py-16">
      <div
        className={`w-full text-left! ${wide ? "max-w-lg" : "max-w-md"}`}
      >
        <header className="mb-8 flex flex-col items-center gap-5 text-center! sm:mb-10 sm:gap-6">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-md"
            aria-hidden="true"
          >
            <Shirt className="h-6 w-6" strokeWidth={2} />
          </div>
          <div className="flex flex-col items-center gap-4 px-2 sm:gap-5">
            <h1 className="m-0! text-2xl! font-semibold! tracking-tight! text-gray-900! sm:text-3xl!">
              {title}
            </h1>
            <p className="text-sm! leading-7! text-gray-600! sm:text-base!">
              {description}
            </p>
          </div>
        </header>

        <div className="rounded-2xl border border-emerald-100 bg-white! p-6 shadow-md sm:p-8">
          {children}
        </div>

        <p className="mt-8! text-center! text-sm! leading-6! text-gray-600!">
          {footerText}{" "}
          <Link
            to={footerLinkTo}
            className="rounded-md font-medium text-emerald-600 underline-offset-4 transition-all duration-200 hover:text-emerald-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            {footerLinkLabel}
          </Link>
        </p>
      </div>
    </section>
  );
};

export const authInputClassName =
  "h-12 rounded-xl border-gray-300 bg-white px-4 text-gray-900 placeholder:text-gray-400 focus:border-emerald-500 focus:ring-emerald-500";

export const authButtonClassName =
  "mt-2 h-12 w-full rounded-xl bg-emerald-600 px-6 text-base font-medium text-white shadow-sm transition-all duration-200 hover:bg-emerald-700 focus-visible:ring-emerald-600 active:bg-emerald-700";

export default AuthShell;
