import { createBrowserRouter, Link, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import HomePage from "./pages/HomePage/HomePage";
import ProjectPage from "./pages/ProjectPage/ProjectPage";
import CoursesPage from "./pages/CoursesPage/CoursesPage";
import CareerPage from "./pages/CareerPage/CareerPage";
import LinksPage from "./pages/LinksPage/LinksPage";
import ProjectDetailsPage from "./pages/ProjectDetailsPage/ProjectDetailsPage";

const router = createBrowserRouter([
    {
        element: <Layout />,
        children: [
            { index: true, element: <HomePage /> },
            { path: "projects", element: <ProjectPage /> },
            { path: "projects/:slug", element: <ProjectDetailsPage /> },
            { path: "courses", element: <CoursesPage /> },
            { path: "career", element: <CareerPage /> },
            { path: "links", element: <LinksPage /> },
            { path: "nfc", element: <LinksPage /> },
            {
                path: "*",
                element: <div className="empty-state"><h1>Page not found</h1><Link to="/">Return home</Link></div>,
            },
        ],
    },
]);

export default function App() {
    return <RouterProvider router={router} />;
}
