import './App.css';
import { createTheme, localStorageColorSchemeManager, MantineProvider } from '@mantine/core';
import '@mantine/core/styles.css';
import '@mantine/carousel/styles.css';
import '@mantine/tiptap/styles.css';
import '@mantine/dates/styles.css';
import '@mantine/notifications/styles.css';
import { Notifications } from '@mantine/notifications';
import { Provider } from 'react-redux';
import Store from './Store';
import AppRoutes from './Pages/AppRoutes';

const colorSchemeManager = localStorageColorSchemeManager({
  key: 'jobhook-color-scheme',
});

function App() {
  const theme = createTheme({
    focusRing: "auto",
    fontFamily: 'Poppins, sans-serif',
    primaryColor: "brightSun",
    primaryShade: { light: 6, dark: 4 },
    defaultRadius: "md",
    colors: {
      // Modern Indigo/Violet accent scale
      brightSun: [
        '#eef2ff', '#e0e7ff', '#c7d2fe', '#a5b4fc', '#818cf8',
        '#6366f1', '#4f46e5', '#4338ca', '#3730a3', '#312e81',
      ],
      // Crisp Slate neutral scale
      mineShaft: [
        '#f8fafc', '#f1f5f9', '#e2e8f0', '#cbd5e1', '#94a3b8',
        '#64748b', '#475569', '#334155', '#1e293b', '#0f172a',
      ],
    },
  });

  return (
    <Provider store={Store}>
      <MantineProvider
        defaultColorScheme="dark"
        colorSchemeManager={colorSchemeManager}
        theme={theme}
      >
        <Notifications position="top-center" zIndex={1000} />
        <AppRoutes />
      </MantineProvider>
    </Provider>
  );
}

export default App;
