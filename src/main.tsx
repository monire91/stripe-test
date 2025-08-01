import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router';
import { routes } from './routes/index.tsx';

const appRouter = createBrowserRouter([
  {
    element: <App />,
    errorElement: <>Error Page</>,
    children: [
      {
        path: "/",
        children: routes
      },
      

      // 404 Page
      {
        path: "*",
        element: <>Not Found Page</>
      }
    ]
  }
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={appRouter} />
  </StrictMode>,
)
