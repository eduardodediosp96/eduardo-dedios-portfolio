import './App.css';
import { createHashRouter, RouterProvider } from 'react-router-dom';

// @Components
import Layout from './components/Layout/Layout';
import AboutMe from './components/AboutMe/AboutMe';
import Projects from './components/Projects/Projects';
import Publications from './components/Publications/Publications';
import Tour from './components/Tour/Tour';

const router = createHashRouter([
  // A guided tour takes the whole window, outside the Layout (no sidebar).
  { path: '/tour/:id', element: <Tour /> },
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        path: '/about-me',
        element: <AboutMe />,
      },
      {
        path: '/projects',
        element: <Projects />,
      },
      {
        path: '/articles',
        element: <Publications />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
