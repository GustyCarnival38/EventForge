import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import { restoreAuth } from "./store/authSlice";
import "./App.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import PopularEvents from "./components/PopularEvents";
import EventsPage from "./components/EventsPage/EventsPage";
import LoginModal from "./components/LoginModal";
import Profile from "./components/Profile/Profile";
import EventForm from "./components/EventForm";

function App() {
  const theme = useSelector((state) => state.theme);
  const isModalOpen = useSelector((state) => state.modalAuth.isModalOpen);
  const dispatch = useDispatch();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const email = localStorage.getItem("email");
    if (token && email) {
      dispatch(restoreAuth({ isAuthenticated: true, user: { email }, token }));
    }
    localStorage.removeItem("authState");
  }, [dispatch]);

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  return (
    <>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <PopularEvents />
            </>
          }
        />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/create-event" element={<EventForm />} />
      </Routes>
      {isModalOpen ? <LoginModal /> : null}
    </>
  );
}

export default App;
