import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../../app/store';
import { toggleTheme } from './themeSlice';

export function ThemeToggle() {
  const currentTheme = useSelector((state: RootState) => state.theme.currentTheme);
  const dispatch = useDispatch();

  return (
    <button
      onClick={() => dispatch(toggleTheme())}
      style={{
        padding: '8px 16px',
        margin: '10px',
        backgroundColor: currentTheme === 'light' ? '#f0f0f0' : '#333',
        color: currentTheme === 'light' ? '#333' : '#f0f0f0',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
      }}
    >
      Toggle Theme ({currentTheme})
    </button>
  );
}