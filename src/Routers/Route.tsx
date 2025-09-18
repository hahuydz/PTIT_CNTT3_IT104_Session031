import { createBrowserRouter } from "react-router-dom";
import ListPost from "../Pages/ListPost";

export const router = createBrowserRouter([
    {
        path: "/list-post",
        element: <ListPost></ListPost>
    }
])