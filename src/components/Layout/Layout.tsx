import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router';
import { ToastContainer } from 'react-toastify';
import { ThemeProvider } from '@emotion/react';

// @Components
import { currentChapter } from '../Home/chapters';
import Home from '../Home/Home';
import Sidebar from './Sidebar/Sidebar';

// @Constants
import { routes } from '@constants/routes';

// @Styles
import { AppShell, MainArea, SplashContainer } from './Layout.styles';
import 'react-toastify/dist/ReactToastify.css';

// @Theme
import getTheme from '@theme/Theme';
import SVGIcon, { ProgrammingIcon } from '@icons';

const Layout = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [colorMode, setColorMode] = useState<'light' | 'dark'>('dark');
  const location = useLocation();
  const locationOrder =
    routes.find((route) => route.href === location.pathname)?.order || 0;
  const theme = getTheme(locationOrder, colorMode);
  const chapter = currentChapter(location.search);
  const isHome = location.pathname === '/';

  useEffect(() => {
    const mode = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (mode) {
      setColorMode(mode);
    }
    setTimeout(() => {
      setShowSplash(false);
    }, 1000);
  }, []);

  const handleUpdateColorMode = (color: 'light' | 'dark') => {
    localStorage.setItem('theme', color);
    setColorMode(color);
  };

  return (
    <ThemeProvider theme={theme}>
      <SplashContainer showSplash={showSplash}>
        <SVGIcon icon={ProgrammingIcon} />
      </SplashContainer>
      <AppShell
        data-appshell
        data-home={isHome}
        data-shopify={isHome && chapter === 'shopify'}
        showSplash={showSplash}
      >
        <ToastContainer />
        <Sidebar
          chapter={isHome ? chapter : undefined}
          colorMode={colorMode}
          handleUpdateColorMode={handleUpdateColorMode}
        />
        <MainArea>{isHome ? <Home chapter={chapter} /> : <Outlet />}</MainArea>
      </AppShell>
    </ThemeProvider>
  );
};

export default Layout;
