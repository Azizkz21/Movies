import { NavLink } from "react-router-dom";
import { icons } from "../components/icons";
import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const navigate = useNavigate();

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = searchValue.trim();
    if (!value) return;
    navigate(`/search?q=${encodeURIComponent(value)}`);
    setSearchValue("");
  };

  return (
    <>
      <header className="sticky top-0 left-0 z-50 w-full bg-black">
        <div className="container flex items-center gap-3 px-1 pt-2 pb-2 mx-auto my-0 xl:pt-4 xl:px-4 xl:pb-4">
          <ul className="items-center hidden gap-3 mr-auto xl:flex">
            <li>
              <NavLink
                className="text-base font-semibold transition hover:text-red-500"
                to={"/"}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                className="text-base font-semibold transition hover:text-red-500"
                to={"/movies"}
              >
                Movies
              </NavLink>
            </li>
            <li>
              <NavLink
                className="text-base font-semibold transition hover:text-red-500"
                to={"/series"}
              >
                Series
              </NavLink>
            </li>
            <li>
              <NavLink
                className="text-base font-semibold transition hover:text-red-500"
                to={"/animation"}
              >
                Animation
              </NavLink>
            </li>
          </ul>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="relative z-50 text-white outline-none xl:hidden"
          >
            <svg
              className={`w-8 h-8 transition-all duration-300 transform  ${
                isOpen ? "rotate-180" : "rotate-0"
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16m-7 6h7"
                />
              )}
            </svg>
          </button>
          <form className="ml-auto sm:w-416w" action="get" onSubmit={handleSearch}>
            <label className="relative w-full" htmlFor="search">
              <input
                className="w-full py-3 pl-3 pr-10 text-base text-black bg-white rounded-3xl placeholder:text-black"
                type="text"
                name="search"
                id="search"
                placeholder="Search movies......."
                autoComplete="off"
                value={searchValue}
                onChange={(event) => setSearchValue(event.target.value)}
              />
              <img
                className={`absolute right-3.5 top-1/2 translate-y-[-50%] pointer-events-none`}
                src={icons.search}
                width={20}
                height={20}
                alt="search"
              />
            </label>
          </form>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-40 bg-black/90 backdrop-blur-sm transition-transform duration-500 xl:hidden ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <nav className="flex flex-col items-center justify-center h-full gap-8">
          <NavLink
            onClick={() => setIsOpen(false)}
            className="text-2xl font-bold"
            to="/"
          >
            Home
          </NavLink>
          <NavLink
            onClick={() => setIsOpen(false)}
            className="text-2xl font-bold"
            to="/movies"
          >
            Movies
          </NavLink>
          <NavLink
            onClick={() => setIsOpen(false)}
            className="text-2xl font-bold"
            to="/series"
          >
            Series
          </NavLink>
          <NavLink
            onClick={() => setIsOpen(false)}
            className="text-2xl font-bold"
            to="/animation"
          >
            Animation
          </NavLink>
        </nav>
      </div>
    </>
  );
}
