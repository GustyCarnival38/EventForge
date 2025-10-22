export default function EventsPage() {
  return (
    <section className="bg-white dark:bg-gray-900 mx-auto relative sm:py-16 lg:pt-20 xl:pb-0">
      <div className="relative mx-auto hidden max-w-screen-xl md:block px-4 py-2">
        <div className="mb-6">
          <h2 className="text-blue-700 dark:text-blue-300 text-4xl">
            Популярные события
          </h2>
          <p className="text-gray-600">Лучшие мероприятия октября 2025</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-hidden max-w-sm mb-6 flex flex-col h-full">
            <div className="bg-blue-50 h-48 w-full overflow-hidden">
              <img
                src="null"
                alt="Мастер-класс по фотографии"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 flex flex-col flex-1">
              <div className="flex flex-col sm:flex-row text-sm text-gray-600 dark:text-gray-300 space-y-1 sm:space-y-0 sm:space-x-4 mb-2">
                <span>Дата: 28.11.2025, 17:00</span>
                <span>Локация: Таганрог</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Мастер-класс по фотографии
              </h3>
              <p className="text-gray-700 dark:text-gray-300 text-base mb-4 line-clamp-2 flex-1">
                Учитесь делать потрясающие снимки с профессиональным фотографом.
              </p>
              <button className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors duration-200 mt-auto">
                Подробнее
              </button>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-hidden max-w-sm mb-6 flex flex-col h-full">
            <div className="bg-blue-50 h-48 w-full overflow-hidden">
              <img
                src="null"
                alt="Мастер-класс по фотографии"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 flex flex-col flex-1">
              <div className="flex flex-col sm:flex-row text-sm text-gray-600 dark:text-gray-300 space-y-1 sm:space-y-0 sm:space-x-4 mb-2">
                <span>Дата: 12.11.2025, 21:00</span>
                <span>Локация: Москва</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Концерт под звездами
              </h3>
              <p className="text-gray-700 dark:text-gray-300 text-base mb-4 line-clamp-2 flex-1">
                Насладитесь живой музыкой на открытом воздухе в центре города.
              </p>
              <button className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors duration-200 mt-auto">
                Подробнее
              </button>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-hidden max-w-sm mb-6 flex flex-col h-full">
            <div className="bg-blue-50 h-48 w-full overflow-hidden">
              <img
                src="null"
                alt="Мастер-класс по фотографии"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 flex flex-col flex-1">
              <div className="flex flex-col sm:flex-row text-sm text-gray-600 dark:text-gray-300 space-y-1 sm:space-y-0 sm:space-x-4 mb-2">
                <span>Дата: 15.11.2025, 17:00</span>
                <span>Локация: Таганрог</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Вечер настольных игр
              </h3>
              <p className="text-gray-700 dark:text-gray-300 text-base mb-4 line-clamp-2 flex-1">
                Соберитесь с друзьями для весёлого вечера игр и общения.
              </p>
              <button className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors duration-200 mt-auto">
                Подробнее
              </button>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-hidden max-w-sm mb-6 flex flex-col h-full">
            <div className="bg-blue-50 h-48 w-full overflow-hidden">
              <img
                src="null"
                alt="Мастер-класс по фотографии"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 flex flex-col flex-1">
              <div className="flex flex-col sm:flex-row text-sm text-gray-600 dark:text-gray-300 space-y-1 sm:space-y-0 sm:space-x-4 mb-2">
                <span>Дата: 06.11.2025, 20:00</span>
                <span>Локация: Онлайн</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Онлайн-лекция по маркетингу
              </h3>
              <p className="text-gray-700 dark:text-gray-300 text-base mb-4 line-clamp-2 flex-1">
                Узнайте секреты продвижения событий в цифровую эпоху.
              </p>
              <button className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors duration-200 mt-auto">
                Подробнее
              </button>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-hidden max-w-sm mb-6 flex flex-col h-full">
            <div className="bg-blue-50 h-48 w-full overflow-hidden">
              <img
                src="null"
                alt="Мастер-класс по фотографии"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 flex flex-col flex-1">
              <div className="flex flex-col sm:flex-row text-sm text-gray-600 dark:text-gray-300 space-y-1 sm:space-y-0 sm:space-x-4 mb-2">
                <span>Дата: 15.11.2025, 20:00</span>
                <span>Локация: Казань</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Фестиваль света
              </h3>
              <p className="text-gray-700 dark:text-gray-300 text-base mb-4 line-clamp-2 flex-1">
                Яркое шоу с проекциями
              </p>
              <button className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors duration-200 mt-auto">
                Подробнее
              </button>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-hidden max-w-sm mb-6 flex flex-col h-full">
            <div className="bg-blue-50 h-48 w-full overflow-hidden">
              <img
                src="null"
                alt="Мастер-класс по фотографии"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 flex flex-col flex-1">
              <div className="flex flex-col sm:flex-row text-sm text-gray-600 dark:text-gray-300 space-y-1 sm:space-y-0 sm:space-x-4 mb-2">
                <span>Дата: 017.11.2025, 22:00</span>
                <span>Локация: Ростов-на-Дону</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Танцевальный марафон
              </h3>
              <p className="text-gray-700 dark:text-gray-300 text-base mb-4 line-clamp-2 flex-1">
                Танцуйте всю ночь с лучшими DJ
              </p>
              <button className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors duration-200 mt-auto">
                Подробнее
              </button>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-hidden max-w-sm mb-6 flex flex-col h-full">
            <div className="bg-blue-50 h-48 w-full overflow-hidden">
              <img
                src="null"
                alt="Мастер-класс по фотографии"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 flex flex-col flex-1">
              <div className="flex flex-col sm:flex-row text-sm text-gray-600 dark:text-gray-300 space-y-1 sm:space-y-0 sm:space-x-4 mb-2">
                <span>Дата: 21.11.2025, 20:00</span>
                <span>Локация: Онлайн</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Лекция по искусству
              </h3>
              <p className="text-gray-700 dark:text-gray-300 text-base mb-4 line-clamp-2 flex-1">
                Исследуйте современное творчество
              </p>
              <button className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors duration-200 mt-auto">
                Подробнее
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
