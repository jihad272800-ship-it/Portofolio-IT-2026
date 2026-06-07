// main.jsx - File utama yang menjalankan aplikasi React
// File ini adalah titik awal (entry point) dari aplikasi kita

import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'  // Import BrowserRouter untuk routing SPA
import App from './App.jsx'
import './index.css'  // Import file CSS global

// ReactDOM.createRoot: membuat root React di element #root (ada di index.html)
// BrowserRouter: membungkus App agar bisa menggunakan fitur routing (react-router-dom)
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)