import React from 'react'
import ReactDOM from 'react-dom/client'
import First from './First.jsx'
import { BrowserRouter } from 'react-router-dom'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
    < First/>
    </BrowserRouter>
    
  </React.StrictMode>,
)