import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Shirt,
  UserRound,
  X,
} from "lucide-react";

import { APP_NAME } from "../../constants/brand";
import useAuth from "../../hooks/useAuth";
import SearchBar from "../SearchBar";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
    isActive
      ? "bg-emerald-50 text-emerald-700"
      : "text-gray-600 hover:bg-emerald-50 hover:text-emerald-700"
  }`;

const Navbar = () => {
  const { user, isAuthenticated, logOut, logOutIsLoading } = useAuth();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);
  const isAdmin = user?.roleName === "Admin";

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-100 bg-white/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-2 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
              <Shirt className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-lg font-semibold tracking-tight text-gray-900 sm:text-xl">
              {APP_NAME}
            </span>
          </Link>

          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Główna nawigacja"
          >
            <NavLink to="/" end className={navLinkClass}>
              Start
            </NavLink>
            <NavLink to="/products" className={navLinkClass}>
              Koszulki
            </NavLink>
            {isAuthenticated && (
              <>
                <NavLink to="/profile" className={navLinkClass}>
                  Profil
                </NavLink>
                <NavLink to="/orders" className={navLinkClass}>
                  Zamówienia
                </NavLink>
              </>
            )}
            {isAdmin && (
              <NavLink to="/admin" className={navLinkClass}>
                <span className="inline-flex items-center gap-2">
                  <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                  Panel
                </span>
              </NavLink>
            )}
          </nav>

          <div className="hidden min-w-0 flex-1 lg:block lg:max-w-md">
            <SearchBar id="navbar-search-desktop" />
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            {isAuthenticated ? (
              <>
                <div className="hidden flex-col items-end xl:flex">
                  <span className="text-sm font-medium text-gray-900">
                    {user?.firstName ? `Witaj, ${user.firstName}` : "Moje konto"}
                  </span>
                  <span className="text-xs text-gray-600">{user?.email}</span>
                </div>
                <button
                  type="button"
                  onClick={() => logOut()}
                  disabled={logOutIsLoading}
                  className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-all duration-200 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  {logOutIsLoading ? "Wylogowywanie..." : "Wyloguj"}
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-xl px-4 py-2 text-sm font-medium text-gray-700 transition-all duration-200 hover:bg-emerald-50 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                >
                  Zaloguj się
                </Link>
                <Link
                  to="/register"
                  className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                >
                  Załóż konto
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-gray-700 transition-all duration-200 hover:bg-emerald-50 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 lg:hidden"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
            aria-label={isMenuOpen ? "Zamknij menu" : "Otwórz menu"}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        <div className="lg:hidden">
          <SearchBar id="navbar-search-mobile" onSearch={closeMenu} />
        </div>

        {isMenuOpen && (
          <nav
            id="mobile-nav"
            className="flex flex-col gap-2 rounded-2xl border border-emerald-100 bg-gray-50 p-4 lg:hidden"
            aria-label="Menu mobilne"
          >
            <NavLink to="/" end className={navLinkClass} onClick={closeMenu}>
              Start
            </NavLink>
            <NavLink to="/products" className={navLinkClass} onClick={closeMenu}>
              Koszulki
            </NavLink>
            {isAuthenticated && (
              <>
                <NavLink
                  to="/profile"
                  className={navLinkClass}
                  onClick={closeMenu}
                >
                  <span className="inline-flex items-center gap-2">
                    <UserRound className="h-4 w-4" aria-hidden="true" />
                    Profil
                  </span>
                </NavLink>
                <NavLink
                  to="/orders"
                  className={navLinkClass}
                  onClick={closeMenu}
                >
                  <span className="inline-flex items-center gap-2">
                    <Package className="h-4 w-4" aria-hidden="true" />
                    Zamówienia
                  </span>
                </NavLink>
              </>
            )}
            {isAdmin && (
              <NavLink to="/admin" className={navLinkClass} onClick={closeMenu}>
                Panel admina
              </NavLink>
            )}

            <div className="mt-2 flex flex-col gap-2 border-t border-emerald-100 pt-4">
              {isAuthenticated ? (
                <>
                  <p className="px-3 text-sm text-gray-600">
                    {user?.firstName
                      ? `Witaj, ${user.firstName}`
                      : user?.email}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      logOut();
                      closeMenu();
                    }}
                    disabled={logOutIsLoading}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 transition-all duration-200 hover:bg-emerald-50 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 disabled:opacity-50"
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                    Wyloguj
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className={`rounded-xl px-4 py-3 text-center text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                      location.pathname === "/login"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-white text-gray-700 hover:bg-emerald-50 hover:text-emerald-700"
                    }`}
                  >
                    Zaloguj się
                  </Link>
                  <Link
                    to="/register"
                    onClick={closeMenu}
                    className="rounded-xl bg-emerald-600 px-4 py-3 text-center text-sm font-medium text-white transition-all duration-200 hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                  >
                    Załóż konto
                  </Link>
                </>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Navbar;
