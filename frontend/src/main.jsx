import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from "./App.jsx"


import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "../node_modules/bootstrap/dist/js/bootstrap.bundle.js";
import "../node_modules/bootstrap-icons/font/bootstrap-icons.css";
import { ChatRouter } from './components/routes/approuter.jsx';


createRoot(document.getElementById('root')).render(
  <StrictMode>
  <ChatRouter/>
  </StrictMode>,
)
