import { createBrowserRouter } from "react-router-dom";
import { BaseLayout } from "./BaseLayout";
import { PostsPage } from "../pages/PostsPage/PostsPage";

export const router = createBrowserRouter([
    {
        element: <BaseLayout />, 
        children: [
        {  
            index: true,
            element: <PostsPage />
        }
    ]}
])