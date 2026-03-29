import { Outlet } from "react-router-dom"

export const BaseLayout = () => {
    return <div>
        <h1>Base layout</h1>
        <Outlet />
    </div>
}