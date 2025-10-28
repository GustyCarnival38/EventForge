import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { logout, updateUser } from "../../store/authSlice";
import { getProfile, updateProfile } from "../../api/api";

export default function Profile() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userInfo = useSelector((state) => state.modalAuth.user);

  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const [isEditingName, setIsEditingName] = useState(false);
  const [isEditingDescription, setIsEditingDescription] = useState(false);
  const [editName, setEditName] = useState(userInfo?.name || "Пользователь");
  const [editDescription, setEditDescription] = useState(
    userInfo?.description || ""
  );
  const [editAvatar, setEditAvatar] = useState(userInfo?.avatar || "");

  useEffect(() => {
    const fetchProfile = async () => {
      setIsLoading(true);
      setError(null);
      const token = localStorage.getItem("token");

      if (!token) {
        setError("Необходима авторизация");
        navigate("/");
        setIsLoading(false);
        return;
      }

      const result = await getProfile(token);

      if (result.success) {
        console.log(result);
        dispatch(updateUser(result.data.user));
        setIsLoading(false);
      } else {
        setError(result.error);
        setIsLoading(false);
      }
    };
    fetchProfile();
  }, [dispatch, navigate]);

  useEffect(() => {
    if (userInfo) {
      setEditName(userInfo.name || "Пользователь");
      setEditDescription(userInfo.description || "");
      setEditAvatar(userInfo?.avatar || "");
    }
  }, [userInfo]);

  function handleLogout() {
    dispatch(logout());
    navigate(-1);
  }

  async function handleSaveName(e) {
    e.preventDefault();

    if (!editName.trim()) {
      setError("Имя не может быть пустым");
      return;
    }

    setIsLoading(true);
    setError(null);
    const token = localStorage.getItem("token");
    const result = await updateProfile(token, {
      name: editName,
      description: userInfo?.description || "",
      avatar: userInfo?.avatar || "",
    });

    if (result.success) {
      dispatch(updateUser(result.data.user));
    } else {
      setError(result.error);
    }

    setIsLoading(false);
    setIsEditingName(false);
  }

  async function handleSaveDescription(e) {
    e.preventDefault();

    setIsLoading(true);
    setError(null);
    const token = localStorage.getItem("token");
    const result = await updateProfile(
      token,

      {
        name: userInfo?.name || "Пользователь",
        description: editDescription,
        avatar: userInfo?.avatar || "",
      }
    );
    if (result.success) {
      dispatch(updateUser(result.data.user));
    } else {
      setError(result.error);
    }
    setIsLoading(false);
    setIsEditingDescription(false);
    console.log("Описание обновлено:", editDescription);
  }

  function handleAvatarChange(e) {
    const file = e.target.files[0];

    if (!file) {
      return;
    }

    const reader = new FileReader();

    reader.onload = (e) => {
      setEditAvatar(e.target.result);
    };

    console.log(reader);

    reader.readAsDataURL(file);
  }

  async function handleSaveAvatar(e) {
    e.preventDefault();

    setIsLoading(true);
    const token = localStorage.getItem("token");

    const result = await updateProfile(token, {
      name: userInfo?.name || "Пользователь",
      description: userInfo?.description || "",
      avatar: editAvatar,
    });

    if (result.success) {
      dispatch(updateUser(result.data.user));
      setEditAvatar("");
    } else {
      setError(result.error);
    }

    setIsLoading(false);
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300 pt-16">
      <div className="max-w-screen-xl mx-auto px-4 py-8">
        <main className="flex-1 overflow-y-auto">
          <section className="mb-12">
            <h2 className="text-blue-700 dark:text-blue-300 text-4xl mb-6">
              Профиль
            </h2>
            <div className="bg-gradient-to-br from-blue-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-lg shadow-lg p-6 flex flex-col sm:flex-row items-center gap-6">
              <div className="relative">
                <img
                  src={
                    editAvatar
                      ? editAvatar
                      : userInfo?.avatar || "https://picsum.photos/120/120"
                  }
                  alt="Фото пользователя"
                  className="w-28 h-28 rounded-full object-cover shadow-lg border-4 border-blue-100 dark:border-gray-700 transition-transform duration-300 hover:scale-105"
                />
                <form onSubmit={(e) => handleSaveAvatar(e)}>
                  {editAvatar && editAvatar !== userInfo?.avatar ? (
                    <div className="flex gap-2 mt-2  absolute top-13 right-8">
                      <button
                        type="submit"
                        className="text-green-600 dark:text-green-400 hover:scale-110 transition-transform duration-200"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="1.5"
                          stroke="currentColor"
                          className="size-6"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="m4.5 12.75 6 6 9-13.5"
                          />
                        </svg>
                      </button>
                      <button
                        onClick={() => setEditAvatar("")}
                        className="text-red-600 dark:text-red-400 hover:scale-110 transition-transform duration-200"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="1.5"
                          stroke="currentColor"
                          className="size-6"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M6 18 18 6M6 6l12 12"
                          />
                        </svg>
                      </button>
                    </div>
                  ) : (
                    <label htmlFor="avatar-upload" className="cursor-pointer">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="w-5 h-5 absolute bottom-0 right-0 text-blue-600 dark:text-blue-300 hover:scale-110 transition-transform duration-200"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10"
                        />
                      </svg>
                      <input
                        id="avatar-upload"
                        className="hidden"
                        onChange={(e) => {
                          handleAvatarChange(e);
                        }}
                        type="file"
                        accept="image/*"
                      />
                    </label>
                  )}
                </form>
              </div>
              <div className="flex-1 text-center sm:text-left space-y-3">
                <div className="flex items-center gap-2">
                  {isEditingName ? (
                    <form
                      className="w-full max-w-[350px] flex items-center gap-2"
                      onSubmit={(e) => {
                        handleSaveName(e);
                      }}
                    >
                      <input
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        placeholder="Введите новое имя"
                        type="text"
                        className="w-full max-w-[350px] px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 transition-all duration-200"
                      />
                      <button
                        type="submit"
                        className="text-green-600 dark:text-green-400 hover:scale-110 transition-transform duration-200"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="1.5"
                          stroke="currentColor"
                          className="size-6"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="m4.5 12.75 6 6 9-13.5"
                          />
                        </svg>
                      </button>
                      <button
                        onClick={() => {
                          setEditName(userInfo?.name || "Пользователь");
                          setIsEditingName(false);
                        }}
                        className="text-red-600 dark:text-red-400 hover:scale-110 transition-transform duration-200"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="1.5"
                          stroke="currentColor"
                          className="size-6"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M6 18 18 6M6 6l12 12"
                          />
                        </svg>
                      </button>
                    </form>
                  ) : (
                    <>
                      <h4 className="text-2xl font-medium text-gray-900 dark:text-gray-100">
                        {userInfo?.name || "Пользователь"}
                      </h4>
                      <button
                        onClick={() => setIsEditingName(true)}
                        className="text-blue-600 dark:text-blue-300 hover:scale-110 transition-transform duration-200"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={1.5}
                          stroke="currentColor"
                          className="w-5 h-5"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10"
                          />
                        </svg>
                      </button>
                    </>
                  )}
                </div>
                <p className="text-gray-600 dark:text-gray-400">
                  {userInfo.email}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Активен с 2025 • Возраст: 32
                </p>
                <div className="flex items-center gap-2">
                  {isEditingDescription ? (
                    <form
                      className="w-full max-w-[650px] flex items-start gap-2"
                      onSubmit={(e) => handleSaveDescription(e)}
                    >
                      <textarea
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                        className="w-full max-w-[650px] px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 transition-all duration-200 resize-y"
                        placeholder="Введите описание"
                        rows="3"
                      />
                      <button
                        type="submit"
                        className="text-green-600 dark:text-green-400 hover:scale-110 transition-transform duration-200"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="1.5"
                          stroke="currentColor"
                          className="size-6"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="m4.5 12.75 6 6 9-13.5"
                          />
                        </svg>
                      </button>
                      <button
                        onClick={() => setIsEditingDescription(false)}
                        className="text-red-600 dark:text-red-400 hover:scale-110 transition-transform duration-200"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="1.5"
                          stroke="currentColor"
                          className="size-6"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M6 18 18 6M6 6l12 12"
                          />
                        </svg>
                      </button>
                    </form>
                  ) : (
                    <>
                      <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                        {userInfo?.description || "Здесь ничего нет"}
                      </p>
                      <button
                        onClick={() => setIsEditingDescription(true)}
                        className="text-blue-600 dark:text-blue-300 hover:scale-110 transition-transform duration-200"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={1.5}
                          stroke="currentColor"
                          className="w-5 h-5"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10"
                          />
                        </svg>
                      </button>
                    </>
                  )}
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleLogout}
                  className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg font-medium shadow-md transition-colors duration-200 overflow-hidden"
                >
                  Выйти
                </button>
              </div>
            </div>
            <div class="group relative mt-10 inline-flex">
              <Link
                to="/create-event"
                title=""
                class="rounded-xl bg-blue-700 px-10 py-3 font-medium text-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:ring-offset-2 hover:bg-blue-600"
              >
                Добавить событие
              </Link>
              <div class="-scale-x-100 absolute left-0 -bottom-10 hidden h-10 w-10 -rotate-12 text-blue-600 md:inline-flex"></div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-blue-700 dark:text-blue-300 text-4xl mb-6">
              Мои события
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105">
                <img
                  src="https://picsum.photos/400/200"
                  alt="Концерт Звезды"
                  className="w-full h-56 object-cover"
                />
                <div className="p-4">
                  <h4 className="font-medium text-gray-900 dark:text-gray-100">
                    Концерт "Звезды"
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    15 ноября 2025, Москва
                  </p>
                  <div className="flex gap-2 mt-4">
                    <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-lg text-sm transition-colors duration-200 overflow-hidden">
                      Подробнее
                    </button>
                    <button className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 px-3 py-1 rounded-lg text-sm transition-colors duration-200 overflow-hidden">
                      Чат
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
