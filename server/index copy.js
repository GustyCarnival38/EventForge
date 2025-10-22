const mongoose = require("mongoose");
mongoose
  .connect("mongodb://localhost:27017/eventforge")
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

const express = require("express");
const cors = require("cors");
const app = express();

const http = require("http");
const { Server } = require("socket.io");
const server = http.createServer(app);
const io = new Server(server);

const authenticate = (req, res, next) => {
  try {
    const token = req.headers.authorization.split(" ")[1];
    if (!token) {
      return res.status(401).json({ error: "Токен не предоставлен" });
    }
    const decoded = jwt.verify(token, "your-secret-key"); // Замени на свой ключ
    req.userId = decoded.id;
    next();
  } catch (err) {
    res.status(401).json({ error: "Неверный токен", details: err.message });
  }
};

// Для Socket.io
io.use((socket, next) => {
  const token = socket.handshake.auth.token;
  if (!token) {
    return next(new Error("Токен не предоставлен"));
  }
  try {
    const decoded = jwt.verify(token, "your-secret-key"); // Замени на свой ключ
    socket.userId = decoded.id;
    next();
  } catch (err) {
    next(new Error("Неверный токен"));
  }
});

// Middleware
app.use(express.json());
app.use(cors());

// Тестовый маршрут
app.get("/api/test", (req, res) => {
  res.json({ message: "Сервер работает!" });
});

// Запуск сервера
server.listen(3001, () => {
  console.log("Запущен сервер 3001");
});

io.on("connection", (socket) => {
  console.log("Пользователь подключился:", socket.id);

  // Присоединение к комнате по ID события
  socket.on("joinRoom", (eventId) => {
    socket.join(eventId);
    console.log(`Пользователь ${socket.id} присоединился к комнате ${eventId}`);
  });

  // Получение и отправка сообщения
  socket.on("sendMessage", async (data) => {
    try {
      const { eventId, text } = data;
      const userId = socket.userId; // Это будет извлечено позже
      const message = new Message({ text, event: eventId, creator: userId });
      await message.save();
      io.to(eventId).emit("receiveMessage", message);
    } catch (err) {
      console.error("Ошибка отправки сообщения:", err);
    }
  });

  socket.on("disconnect", () => {
    console.log("Пользователь отключился:", socket.id);
  });
});

const testSchema = new mongoose.Schema({ name: String });
const Test = mongoose.model("Test", testSchema);

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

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

app.get("/api/test-db", async (req, res) => {
  try {
    const newTest = new Test({ name: "TestDoc" });
    await newTest.save();
    res.json({ message: "Документ сохранен!", data: newTest });
  } catch (err) {
    res
      .status(500)
      .json({ error: "Не удалось сохранить документ", details: err.message });
  }
});

const bcrypt = require("bcryptjs");
const validator = require("validator");

app.post("/api/auth/register", async (req, res) => {
  try {
    const { email, password } = req.body;
    // 1. Проверка данных
    if (!validator.isEmail(email)) {
      return res
        .status(400)
        .json({ error: "Некорректный формат email адреса" });
    }
    if (password.length < 6) {
      return res
        .status(400)
        .json({ error: "Пароль должен содержать не менее 6 символов" });
    }

    // 2. Проверка уникальности email
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "Email уже зарегистрирован" });
    }

    // 3. Хэширование пароля
    const hashedPassword = bcrypt.hashSync(password, 10);

    // 4. Создание и сохранение пользователя
    const newUser = new User({ email, password: hashedPassword });
    await newUser.save();

    res.status(201).json({ message: "Регистрация прошла успешно" });
  } catch (err) {
    res.status(500).json({ error: "Ошибка регистрации", details: err.message });
  }
});

const jwt = require("jsonwebtoken");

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
    const token = jwt.sign({ id: user._id }, "your-secret-key", {
      expiresIn: "1h",
    });

    res.json({ message: "Вход выполнен успешно", token });
  } catch (err) {
    res.status(500).json({ error: "Ошибка входа", details: err.message });
  }
});

app.get("/api/protected", authenticate, (req, res) => {
  res.json({ message: "Доступ к защищенному маршруту получен" });
});

app.get("/api/profile", authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    if (!user) {
      return res.status(404).json({ error: "Пользователь не найден" });
    }
    const events = await Event.find({ creator: req.userId });
    res.json({ message: "Профиль получен", user, events });
  } catch (err) {
    res
      .status(500)
      .json({ error: "Не удалось загрузить профиль", details: err.message });
  }
});

app.post("/api/events", authenticate, async (req, res) => {
  try {
    const { title, date, location } = req.body;
    // 1. Проверка данных
    if (!title || !date || !location) {
      return res.status(400).json({
        error: "Все поля (название, дата, место) обязательны для заполнения",
      });
    }

    // 2. Получение ID создателя из токена
    const userId = req.userId; // Это будет извлечено из middleware позже

    // 3. Создание и сохранение события
    const newEvent = new Event({ title, date, location, creator: userId });
    await newEvent.save();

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
    res.json({ message: "События получены", events });
  } catch (err) {
    res
      .status(500)
      .json({ error: "Не удалось загрузить события", details: err.message });
  }
});
