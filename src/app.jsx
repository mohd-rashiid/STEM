// eslint-disable perfectionist/sort-imports
import 'src/global.css';

// ----------------------------------------------------------------------

import { Provider } from 'react-redux';

import Router from 'src/routes/routes';

import { useScrollToTop } from 'src/hooks/use-scroll-to-top';

import ThemeProvider from 'src/theme';

import ProgressBar from 'src/components/progress-bar';
import { MotionLazy } from 'src/components/animate/motion-lazy';
import { SettingsDrawer, SettingsProvider } from 'src/components/settings';

// style
import './style/custom.scss';
import store from './server/store/store';
import { SnackbarAlert } from './components/snack/snackAlert';

// ----------------------------------------------------------------------

export default function App() {
  useScrollToTop();

  return (
    <SettingsProvider
      defaultSettings={{
        themeMode: 'light', // 'light' | 'dark'
        themeDirection: 'ltr', //  'rtl' | 'ltr'
        themeContrast: 'default', //  'default' | 'bold'
        themeLayout: 'vertical', // 'vertical' | 'horizontal' | 'mini'
        themeColorPresets: 'orange', // 'default' | 'cyan' | 'purple' | 'blue' | 'orange' | 'red'
        themeStretch: false,
      }}
    >
      <ThemeProvider>
        <MotionLazy>
          <Provider store={store}>
            <SettingsDrawer />
            <ProgressBar />
            <SnackbarAlert />
            <Router />
          </Provider>
        </MotionLazy>
      </ThemeProvider>
    </SettingsProvider>
  );
}
