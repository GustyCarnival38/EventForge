import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleModal, login } from "../../store/authSlice";
import { toggleTheme } from "../../store/themeSlice";

export default function IconButton() {
  const isAuthenticated = useSelector(
    (state) => state.modalAuth.isAuthenticated
  );
  const theme = useSelector((state) => state.theme);

  const dispatch = useDispatch();

  return (
    <div className="flex flex-row space-x-2 items-center">
      {isAuthenticated ? (
        <Link to="/profile">
          {" "}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-6 dark:text-indigo-300"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
            />
          </svg>{" "}
        </Link>
      ) : (
        <button
          onClick={() => dispatch(toggleModal())}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-6 dark:text-indigo-300"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l-3 3m0 0 3 3m-3-3h12.75"
            />
          </svg>
        </button>
      )}

      {/* Кнопка переключения темы с анимацией */}
      <button
        onClick={() => dispatch(toggleTheme())}
        className=" overflow-hidden
          relative p-2 rounded-lg 
          bg-gradient-to-br from-gray-100 to-gray-200 
          dark:from-gray-800 dark:to-gray-700
          hover:from-gray-200 hover:to-gray-300 
          dark:hover:from-gray-700 dark:hover:to-gray-600
          shadow-sm hover:shadow-md
          transition-all duration-300 ease-in-out
          transform hover:scale-105
          group
        "
      >
        {/* Анимированная иконка луны/солнца */}
        <div className="relative w-6 h-6">
          {/* Солнце (для светлой темы) */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className={`
              size-6 absolute top-0 left-0
              transition-all duration-500 ease-in-out
              transform
              ${
                theme === "light"
                  ? "opacity-100 rotate-0 scale-100 text-amber-500"
                  : "opacity-0 rotate-90 scale-50"
              }
            `}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
            />
          </svg>

          {/* Луна (для темной темы) */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className={`
              size-6 absolute top-0 left-0
              transition-all duration-500 ease-in-out
              transform
              ${
                theme === "dark"
                  ? "opacity-100 rotate-0 scale-100 text-indigo-300"
                  : "opacity-0 -rotate-90 scale-50"
              }
            `}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
            />
          </svg>
        </div>

        {/* Эффект пульсации при наведении */}
        <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" />
      </button>
    </div>
  );
}
