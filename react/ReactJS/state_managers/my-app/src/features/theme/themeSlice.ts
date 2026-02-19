import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type ThemeState = {
  currentTheme: 'light' | 'dark';
};

const initialState: ThemeState = {
  currentTheme: 'light',
};

export const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.currentTheme = state.currentTheme === 'light' ? 'dark' : 'light';
    },
    setTheme: (state, action: PayloadAction<'light' | 'dark'>) => {
      state.currentTheme = action.payload;
    },
  },
});

// Изменяем экспорт селектора
export const selectCurrentTheme = (state: { theme: ThemeState }) => state.theme.currentTheme;

export const { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice;