import { Link } from "react-router-dom";
import { Shirt } from "lucide-react";
import { APP_NAME, APP_TAGLINE } from "../../constants/brand";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-emerald-100 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 md:grid-cols-3 md:gap-6 lg:px-8 lg:py-10">
        <div className="space-y-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <Shirt className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-base font-semibold text-gray-900">
              {APP_NAME}
            </span>
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-gray-600">
            {APP_TAGLINE}. Wybierz ligę, klub i rozmiar, a potem zamów koszulkę
            dopasowaną do Twojego stylu kibicowania.
          </p>
        </div>

        <nav aria-label="Linki w stopce" className="space-y-3">
          <p className="text-sm font-semibold text-gray-900">Nawigacja</p>
          <ul className="space-y-2 text-sm">
            <li>
              <Link
                to="/"
                className="rounded-md text-gray-600 transition-all duration-200 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                Start
              </Link>
            </li>
            <li>
              <Link
                to="/products"
                className="rounded-md text-gray-600 transition-all duration-200 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                Koszulki
              </Link>
            </li>
            <li>
              <Link
                to="/login"
                className="rounded-md text-gray-600 transition-all duration-200 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                Logowanie
              </Link>
            </li>
            <li>
              <Link
                to="/register"
                className="rounded-md text-gray-600 transition-all duration-200 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                Rejestracja
              </Link>
            </li>
          </ul>
        </nav>

        <div className="space-y-3">
          <p className="text-sm font-semibold text-gray-900">Konto</p>
          <p className="text-sm leading-relaxed text-gray-600">
            Zaloguj się, aby śledzić zamówienia i wracać do wybranych koszulek.
          </p>
          <Link
            to="/products"
            className="inline-flex rounded-xl bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
          >
            Przeglądaj koszulki
          </Link>
        </div>
      </div>

      <div className="border-t border-emerald-50 bg-gray-50">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-sm text-gray-600 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {year} {APP_NAME}. Wszelkie prawa zastrzeżone.
          </p>
          <p>
            Wykonał:{" "}
            <span className="font-medium text-emerald-700">Mariusz Wójcik</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
