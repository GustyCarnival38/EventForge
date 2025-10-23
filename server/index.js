const mongoose = require("mongoose");
mongoose
  .connect("mongodb://localhost:27017/eventforge")
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const validator = require("validator");
const jwt = require("jsonwebtoken");

const app = express();
app.use(express.json({ limit: "50mb" }));
app.use(cors());

const http = require("http");
const { Server } = require("socket.io");
const server = http.createServer(app);
const io = new Server(server);

const SECRET_KEY = "your-secret-key";

// ======================
// 🔹 Middleware: Проверка токена
// ======================
const authenticate = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      return res.status(401).json({ error: "Токен не предоставлен" });
    }
    const decoded = jwt.verify(token, SECRET_KEY);
    req.userId = decoded.id;
    next();
  } catch (err) {
    res.status(401).json({ error: "Неверный токен", details: err.message });
  }
};

// ======================
// 🔹 Socket.io авторизация
// ======================
io.use((socket, next) => {
  const token = socket.handshake.auth.token;
  if (!token) {
    return next(new Error("Токен не предоставлен"));
  }
  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    socket.userId = decoded.id;
    next();
  } catch (err) {
    next(new Error("Неверный токен"));
  }
});

// ======================
// 🔹 Схемы MongoDB
// ======================
const testSchema = new mongoose.Schema({ name: String });
const Test = mongoose.model("Test", testSchema);

// 🔹 добавлено для профиля ↓↓↓
const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: { type: String, default: "Пользователь" },
  description: { type: String, default: "Здесь ничего нет" },
  avatar: { type: String, default: "" }, // ссылка или base64
  // 🔹 Исправлено: Добавлено поле age, так как оно упоминается в PUT /api/profile, но отсутствовало в схеме. Установлено default: 0 для соответствия примеру в Profile.jsx (возраст: 32).
  age: { type: Number, default: 0 },
});
// 🔹 добавлено для профиля ↑↑↑

const User = mongoose.model("User", userSchema);

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  date: { type: Date, required: true },
  location: { type: String, required: true },
  creator: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
});
const Event = mongoose.model("Event", eventSchema);

const messageSchema = new mongoose.Schema({
  text: { type: String, required: true },
  event: { type: mongoose.Schema.Types.ObjectId, ref: "Event", required: true },
  creator: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  createdAt: { type: Date, default: Date.now },
});
const Message = mongoose.model("Message", messageSchema);

// ======================
// 🔹 Тестовый маршрут
// ======================
app.get("/api/test", (req, res) => {
  res.json({ message: "Сервер работает!" });
});

// ======================
// 🔹 Регистрация пользователя
// ======================
app.post("/api/auth/register", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Все поля обязательны" });
    }

    if (!validator.isEmail(email)) {
      return res.status(400).json({ error: "Некорректный email" });
    }

    if (password.length < 6) {
      return res
        .status(400)
        .json({ error: "Пароль должен быть не менее 6 символов" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ error: "Email уже используется" });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);
    const newUser = new User({ email, password: hashedPassword });
    await newUser.save();

    res.status(201).json({ message: "Регистрация прошла успешно" });
  } catch (err) {
    res.status(500).json({ error: "Ошибка регистрации", details: err.message });
  }
});

// ======================
// 🔹 Вход пользователя
// ======================
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    // 1. Поиск пользователя
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: "Пользователь не найден" });
    }

    // 2. Проверка пароля
    const isMatch = bcrypt.compareSync(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Неверный пароль" });
    }

    // 3. Генерация токена
    const token = jwt.sign({ id: user._id }, SECRET_KEY, {
      expiresIn: "1h",
    });

    // 🔹 Исправлено: Изменён ответ, чтобы возвращать объект user с полями email, name, description, avatar, age (без пароля). Это соответствует требованиям для фронтенда (authSlice.js ожидает эти данные в action.payload.user). Убрано message, так как теперь возвращается token и user напрямую.
    res.json({
      token,
      user: {
        email: user.email,
        name: user.name,
        description: user.description,
        avatar: user.avatar,
        age: user.age,
      },
    });
  } catch (err) {
    res.status(500).json({ error: "Ошибка входа", details: err.message });
  }
});

// ======================
// 🔹 Профиль пользователя
// ======================
app.get("/api/profile", authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    if (!user) {
      return res.status(404).json({ error: "Пользователь не найден" });
    }

    const events = await Event.find({ creator: req.userId });

    // 🔹 Исправлено: Добавлена популяция creator в events для возврата имени автора (name) в ответе, так как имя используется в фронтенде (карточки событий). Это упрощает отображение автора в Profile.jsx и других компонентах.
    await Event.populate(events, { path: "creator", select: "name" });

    res.json({ message: "Профиль успешно получен", user, events });
  } catch (err) {
    res.status(500).json({
      error: "Ошибка загрузки профиля",
      details: err.message,
    });
  }
});

// Обновление профиля
app.put("/api/profile", authenticate, async (req, res) => {
  try {
    const { name, age, description, avatar } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      req.userId,
      { name, age, description, avatar },
      { new: true }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({ error: "Пользователь не найден" });
    }

    res.json({
      message: "Профиль обновлён успешно",
      user: updatedUser,
    });
  } catch (err) {
    res.status(500).json({
      error: "Ошибка обновления профиля",
      details: err.message,
    });
  }
});
// 🔹 добавлено для профиля (конец)

// ======================
// 🔹 События
// ======================
app.post("/api/events", authenticate, async (req, res) => {
  try {
    const { title, date, location } = req.body;
    if (!title || !date || !location) {
      return res
        .status(400)
        .json({ error: "Все поля обязательны для заполнения" });
    }

    const newEvent = new Event({
      title,
      date,
      location,
      creator: req.userId,
    });
    await newEvent.save();

    // 🔹 Исправлено: Добавлена популяция creator в newEvent для возврата имени автора (name) в ответе, чтобы фронтенд сразу мог отобразить автора события.
    await newEvent.populate("creator", "name");

    res.status(201).json({ message: "Событие создано", event: newEvent });
  } catch (err) {
    res
      .status(500)
      .json({ error: "Не удалось создать событие", details: err.message });
  }
});

app.get("/api/events", async (req, res) => {
  try {
    const events = await Event.find();

    // 🔹 Исправлено: Добавлена популяция creator в events для возврата имени автора (name) в ответе, чтобы фронтенд (PopularEvents.jsx или другие) мог отображать автора без дополнительных запросов.
    await Event.populate(events, { path: "creator", select: "name" });

    res.json({ message: "События получены", events });
  } catch (err) {
    res
      .status(500)
      .json({ error: "Не удалось загрузить события", details: err.message });
  }
});

// ======================
// 🔹 Socket.io сообщения
// ======================
io.on("connection", (socket) => {
  console.log("Пользователь подключился:", socket.id);

  socket.on("joinRoom", (eventId) => {
    socket.join(eventId);
    console.log(`Пользователь ${socket.id} присоединился к комнате ${eventId}`);
  });

  socket.on("sendMessage", async (data) => {
    try {
      const { eventId, text } = data;
      const userId = socket.userId;
      const message = new Message({ text, event: eventId, creator: userId });
      await message.save();

      // 🔹 Исправлено: Добавлена популяция creator в message для возврата имени автора (name) в emit, чтобы фронтенд (чат) мог отображать имя отправителя сообщения.
      await message.populate("creator", "name");

      io.to(eventId).emit("receiveMessage", message);
    } catch (err) {
      console.error("Ошибка отправки сообщения:", err);
    }
  });

  socket.on("disconnect", () => {
    console.log("Пользователь отключился:", socket.id);
  });
});

// ======================
// 🔹 Запуск сервера
// ======================
server.listen(3001, () => {
  console.log("🚀 Сервер запущен на порту 3001");
});
