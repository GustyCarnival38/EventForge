import Menu from "../Menu";
import IconButton from "../IconButton";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";

export default function Header() {
  const theme = useSelector((state) => state.theme);
  const dispatch = useDispatch();

  return (
    <header className="z-40 bg-white dark:bg-gray-900 fixed top-0 w-full">
      <div className="max-w-screen-xl mx-auto flex flex-row justify-between items-center px-4 py-2">
        <Link
          to="/"
          className="text-blue-700 dark:text-blue-300 font-bold text-3xl"
        >
          EventForge
        </Link>
        <Menu />
        <IconButton dispatch={dispatch} theme={theme} />
      </div>
    </header>
  );
}
