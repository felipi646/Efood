import { Provider } from "react-redux";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Home from "./pages/Home";
import Restaurant from "./pages/Restaurant";
import { store } from "./store";
import Layout from "./Layout";

const rotas = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/restaurante/:id",
        element: <Restaurant />,
      },
    ],
  },
]);

function App() {
  return (
    <Provider store={store}>
      <RouterProvider router={rotas} />
    </Provider>
  );
}

export default App;
