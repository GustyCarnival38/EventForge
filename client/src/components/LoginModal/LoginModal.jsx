import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { login, toggleModal, toggleRegister } from "../../store/authSlice";
import { registerUser, loginUser } from "../../api/api";
import loadingGif from "../../assets/images/isLoading.gif";

export default function LoginModal() {
  const isRegisterOpen = useSelector((state) => state.modalAuth.isRegisterOpen);
  const dispatch = useDispatch();

  const [emailValue, setEmailValue] = useState("");
  const [passValue, setPassValue] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  function handleEmailInput(e) {
    setEmailValue(e.target.value);
  }

  function handlePassInput(e) {
    setPassValue(e.target.value);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMessage("");

    if (emailValue.trim() === "" || passValue.trim() === "") {
      return setErrorMessage("Заполните все поля");
    }

    if (!/^[^@]+@[^@]+\.[^@]+$/.test(emailValue)) {
      return setErrorMessage("Введите корректный email");
    }

    if (passValue.length < 6) {
      return setErrorMessage("Пароль должен содержать не менее 6 символов");
    }

    setIsLoading(true);

    if (isRegisterOpen) {
      const result = await registerUser({
        email: emailValue,
        password: passValue,
      });

      if (result.success === false) {
        setErrorMessage(result.error);
        setIsLoading(false);
        return;
      }

      const resultLogin = await loginUser({
        email: emailValue,
        password: passValue,
      });

      if (resultLogin.success === false) {
        setErrorMessage(
          `Регистрация прошла успешно, но вход не удался: ${resultLogin.error}`
        );
        setIsLoading(false);
        return;
      }

      localStorage.setItem("email", emailValue);
      localStorage.setItem("token", resultLogin.data.token);
      dispatch(
        login({ user: { email: emailValue }, token: resultLogin.data.token })
      );
      setIsLoading(false);
      dispatch(toggleModal());
      return;
    }

    const resultLogin = await loginUser({
      email: emailValue,
      password: passValue,
    });

    if (resultLogin.success === false) {
      setErrorMessage(resultLogin.error);
      setIsLoading(false);
      return;
    }

    localStorage.setItem("email", emailValue);
    localStorage.setItem("token", resultLogin.data.token);
    dispatch(
      login({ user: { email: emailValue }, token: resultLogin.data.token })
    );
    setIsLoading(false);
    dispatch(toggleModal());
    return;
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-md p-8 transform transition-all duration-300 scale-100">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">
            {isRegisterOpen ? "Регистрация" : "Вход"}
          </h2>
          <button
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition"
            onClick={() => dispatch(toggleModal())}
          >
            &times;
          </button>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">
              Email
            </label>
            <input
              value={emailValue}
              onChange={handleEmailInput}
              type="email"
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-indigo-500 outline-none transition"
              placeholder="Введите email"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">
              Пароль
            </label>
            <input
              value={passValue}
              onChange={handlePassInput}
              type="password"
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-indigo-500 outline-none transition"
              placeholder="Введите пароль"
            />
          </div>

          <div className="space-y-3">
            <button
              disabled={isLoading}
              type="submit"
              className="flex justify-center items-center gap-3 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg shadow-md transition disabled:bg-gray-400 disabled:cursor-not-allowed disabled:shadow-none disabled:hover:bg-gray-400"
            >
              {isRegisterOpen ? "Зарегистрироваться" : "Войти"}
              {isLoading ? <img src={loadingGif} className="w-6 h-6" /> : null}
            </button>
            <button
              onClick={() => dispatch(toggleRegister())}
              type="button"
              className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-200 font-semibold py-3 rounded-lg transition"
            >
              {isRegisterOpen ? "Уже есть аккаунт? Войти" : "Регистрация"}
            </button>
          </div>
        </form>
        <p className="text-red-500 text-sm mt-2">{errorMessage}</p>
        {!isRegisterOpen && (
          <div className="mt-6 text-center">
            <a href="#" className="text-sm text-indigo-600 hover:underline">
              Забыли пароль?
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
