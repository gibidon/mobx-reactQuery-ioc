import { RouterProvider } from "react-router-dom"
import { DiContainerProvider } from "../shared/react/DiContainerProvider"
import { appContainer } from "./di/container"
import { router } from "./router"

function App() {

  return (
    <DiContainerProvider container={appContainer}>
      <RouterProvider router={router}/>
    </DiContainerProvider>
  )
}

export default App
