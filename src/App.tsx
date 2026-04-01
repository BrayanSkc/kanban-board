import { Fragment } from "react/jsx-runtime";
import { KanbanBoard } from "./pages/kanbanBoard";
import { ToastContainer } from 'react-toastify';

function App() {

  return (
    <Fragment>
      <KanbanBoard />
      <ToastContainer
        position="top-right"
        autoClose={4000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        limit={4}
      />
    </Fragment>
  )
}

export default App;