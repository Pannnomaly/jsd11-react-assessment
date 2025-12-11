import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Owner from "./pages/Owner";

export default function App ()
{
    const router = createBrowserRouter([
        {
            path: "/",
            element: <Layout />,
            errorElement: (
                <div className="min-h-screen flex justify-center items-center">
                    <h1 className="text-4xl">404 - Page not found!</h1>
                </div>
            ),
            children: [
                { path: "/", element: <Home /> },
                { path: "/owner", element: <Owner /> },
            ],
        },
    ]);

    return (
        <RouterProvider router={router}/>
    );
}