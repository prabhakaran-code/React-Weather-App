import { ToastContainer } from "react-toastify"
import Weather from "./components/Weather"

const App = () => {
  return (
    <div className="app">
      <Weather/>
      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  )
}

export default App
