import { Link } from "react-router-dom";

export default function Menu() {
  return (
    <nav className="absolute left-1/2 transform -translate-x-1/2">
      <ul className="flex flex-row space-x-4">
        <li>
          <Link
            to="/"
            className="text-gray-900 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300 ease-in-out font-medium"
          >
            Главная
          </Link>
        </li>
        <li>
          <Link
            to="/events"
            className="text-gray-900 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300 ease-in-out font-medium"
          >
            Афиша
          </Link>
        </li>
        <li>
          <Link
            to="/about"
            className="text-gray-900 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300 ease-in-out font-medium"
          >
            О проекте
          </Link>
        </li>
      </ul>
    </nav>
  );
}
