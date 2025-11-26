import { createBrowserRouter } from "react-router";
import Login from "../components/pages/Login";
import Register from "../components/pages/Register";
import Dashboard from "../components/pages/Dashboard";
import ProtectedRoute from "../router/ProtectedRoute"
import BookmarkPage from "../components/pages/BookmarkPage";
import NotificationPage from "../components/pages/NotificationPage";
import MessagePage from "../components/pages/MessagePage";
import HomePage from "../components/pages/HomePage";
import ExplorePage from "../components/pages/ExplorePage";
import SavePage from "../components/pages/SavePage";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Login/>
    },
    {
        path: "/register",
        element: <Register/>
    },
    {
        path: "/dashboard",
        element: (
            <ProtectedRoute>
                <Dashboard/>
            </ProtectedRoute>
        ),
        children: [
            {
                index: true,
                element: <HomePage/>
            },
            {
                path: "bookmark",
                element: <BookmarkPage/>
            },
            {
                path: "notification",
                element: <NotificationPage/>
            },
            {
                path: "message",
                element: <MessagePage/>
            }
        ]
    },
    {
        path: "dashboard2",
        element: <Dashboard/>,
        children: [
            {
                index: true,
                element: <HomePage/>
            },
            {
                path: "explore",
                element: <ExplorePage/>
            },
            {
                path: "save",
                element: <SavePage/>
            },
            {
                path: "bookmark",
                element: <BookmarkPage/>
            },
            {
                path: "notification",
                element: <NotificationPage/>
            },
            {
                path: "message",
                element: <MessagePage/>
            }
        ]
    }
])