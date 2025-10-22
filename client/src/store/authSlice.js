import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isModalOpen: false,
  isRegisterOpen: false,
  isAuthenticated: false,
  user: {
    email: null,
    name: "Пользователь!!!",
    description: "Здесь ничего нет!!!",
    avatar: null,
  },
  token: null,
};

const authSlice = createSlice({
  name: "modalAuth",
  initialState,
  reducers: {
    toggleModal: (state) => {
      state.isModalOpen = !state.isModalOpen;
    },
    toggleRegister: (state) => {
      state.isRegisterOpen = !state.isRegisterOpen;
    },
    login: (state, action) => {
      state.isAuthenticated = true;
      state.token = action.payload.token;
      state.user = {
        email: action.payload.user.email,
        name: action.payload.user.name,
        description: action.payload.user.description,
        avatar: action.payload.avatar,
      };
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = initialState.user;
      state.token = null;
      localStorage.setItem("email", "");
      localStorage.setItem("token", "");
    },
    restoreAuth: (state, action) => {
      state.isAuthenticated = action.payload.isAuthenticated;
      state.user = {
        email: action.payload.user.email,
        name: action.payload.user.name,
        description: action.payload.user.description,
        avatar: action.payload.avatar,
      };
      state.token = action.payload.token;
    },
    updateUser: (state, action) => {
      state.user = {
        ...state.user,
        name: action.payload.name,
        description: action.payload.description,
        avatar: action.payload.avatar,
      };
    },
  },
});

export const {
  toggleModal,
  toggleRegister,
  login,
  logout,
  restoreAuth,
  updateUser,
} = authSlice.actions;

export default authSlice.reducer;
