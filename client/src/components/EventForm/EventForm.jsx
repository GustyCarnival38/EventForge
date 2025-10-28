export default function EventForm() {
  return (
    <div className=" bg-gradient-to-tr from-blue-50 via-pink-50 to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="pt-20 -full max-w-6xl m-auto">
        <h2 className="text-blue-700 dark:text-blue-300 text-4xl">
          Редактор события
        </h2>
        <p className="text-gray-600">Лучшие мероприятия октября 2025</p>
      </div>
      <div className="min-h-screen pt-20 pb-24 px-2 flex justify-center items-start">
        {/* Main Card and Preview */}
        <div className="w-full max-w-6xl flex flex-col lg:flex-row gap-10">
          {/* Main Form Card */}
          <div className="lg:w-2/3">
            <div className="rounded-3xl shadow-2xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border border-gray-300 dark:border-gray-700 p-10 animate-fadeIn">
              <h1 className="text-4xl font-bold mb-6 text-purple-700 dark:text-purple-300 tracking-tight">
                Новое событие
              </h1>
              {/* IMAGE UPLOAD */}
              <div className="mb-6">
                <label className="block mb-2 font-semibold text-gray-700 dark:text-gray-300">
                  Афиша события
                </label>
                <div className="flex items-center gap-4">
                  <input
                    type="file"
                    accept="image/*"
                    className="block w-full text-sm text-gray-500 dark:text-gray-400 cursor-pointer"
                  />
                  <div className="flex-shrink-0 w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-2xl overflow-hidden flex items-center justify-center">
                    {/* Image preview (пока просто иконка как плейсхолдер) */}
                    <span
                      role="img"
                      aria-label="preview"
                      className="text-3xl text-gray-400"
                    >
                      🖼️
                    </span>
                  </div>
                </div>
              </div>
              {/* FIELDS */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Название*
                  </label>
                  <input
                    type="text"
                    placeholder="React Moscow Meetup"
                    className="w-full bg-gray-100 dark:bg-gray-700 rounded-xl px-4 py-3 border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-purple-400 outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Категория*
                  </label>
                  <select className="w-full bg-gray-100 dark:bg-gray-700 rounded-xl px-4 py-3 border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-purple-400 outline-none">
                    <option value="">Выберите...</option>
                    <option value="meetup">🤝 Встреча</option>
                    <option value="workshop">🔧 Мастер-класс</option>
                    <option value="lecture">📖 Лекция</option>
                    <option value="party">🎉 Вечеринка</option>
                    <option value="other">Другое</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Дата*
                  </label>
                  <input
                    type="date"
                    className="w-full bg-gray-100 dark:bg-gray-700 rounded-xl px-4 py-3 border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-purple-400 outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Время*
                  </label>
                  <input
                    type="time"
                    className="w-full bg-gray-100 dark:bg-gray-700 rounded-xl px-4 py-3 border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-purple-400 outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Место / Ссылка*
                  </label>
                  <input
                    type="text"
                    placeholder="Адрес, ссылка Zoom..."
                    className="w-full bg-gray-100 dark:bg-gray-700 rounded-xl px-4 py-3 border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-purple-400 outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Стоимость (₽)
                  </label>
                  <input
                    type="number"
                    placeholder="Бесплатно"
                    className="w-full bg-gray-100 dark:bg-gray-700 rounded-xl px-4 py-3 border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-purple-400 outline-none"
                  />
                </div>
              </div>
              {/* DESCRIPTION/TAGS */}
              <div className="mt-6">
                <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Описание
                </label>
                <textarea
                  rows="4"
                  placeholder="Опишите детали, формат, для кого событие..."
                  className="w-full bg-gray-100 dark:bg-gray-700 rounded-xl px-4 py-3 border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-purple-400 outline-none resize-none"
                />
              </div>
              <div className="mt-6">
                <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Теги
                </label>
                <input
                  type="text"
                  placeholder="React, Frontend, мастер-класс"
                  className="w-full bg-gray-100 dark:bg-gray-700 rounded-xl px-4 py-3 border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-purple-400 outline-none"
                />
              </div>
            </div>
          </div>
          {/* RIGHT PREVIEW CARD */}
          <div className="lg:w-1/3">
            <div className="sticky top-28 rounded-3xl shadow-xl bg-white/60 dark:bg-gray-900/80 backdrop-blur-sm border border-gray-300 dark:border-gray-700 p-8 animate-fadeIn flex flex-col gap-4">
              {/* Image */}
              <div className="w-full h-40 bg-gray-200 dark:bg-gray-800 rounded-2xl mb-4 flex items-center justify-center">
                <span className="text-4xl text-gray-300 dark:text-gray-500">
                  🖼️
                </span>
              </div>
              {/* Title/Category */}
              <div className="text-2xl font-bold text-purple-700 dark:text-purple-300 mb-2">
                React Moscow Meetup
              </div>
              <div className="text-sm text-blue-600 dark:text-blue-400 mb-2 flex gap-2 items-center">
                <span>🤝</span>
                <span>Встреча</span>
              </div>
              {/* Date/Time/Location */}
              <div className="flex flex-col gap-2 mb-2 text-gray-600 dark:text-gray-300">
                <div>
                  <span className="inline-block mr-1">📅</span> 18.11.2025
                </div>
                <div>
                  <span className="inline-block mr-1">🕑</span> 18:30
                </div>
                <div>
                  <span className="inline-block mr-1">📍</span> Москва, ул.
                  Примерная, д.1
                </div>
              </div>
              {/* Price */}
              <div className="text-md text-green-600 dark:text-green-400 font-bold mb-2">
                Бесплатно
              </div>
              {/* Description */}
              <div className="text-sm text-gray-700 dark:text-gray-200 mb-2">
                Опиши детали события для preview (динамически подставляешь тут
                через state)
              </div>
              {/* Tags */}
              <div className="text-xs flex gap-2 flex-wrap">
                <span className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-2 py-1 rounded-2xl">
                  React
                </span>
                <span className="bg-pink-100 dark:bg-pink-900 text-pink-700 dark:text-pink-300 px-2 py-1 rounded-2xl">
                  Frontend
                </span>
                <span className="bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 px-2 py-1 rounded-2xl">
                  Код
                </span>
              </div>
            </div>
          </div>
        </div>
        {/* Floating Action Button */}
        <button className="fixed bottom-8 right-8 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-pink-500 hover:to-indigo-500 text-white rounded-full px-8 py-4 shadow-2xl font-bold text-xl transition-all duration-300">
          Создать событие
        </button>
      </div>
    </div>
  );
}
