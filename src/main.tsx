import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './styles/site.css'
import './styles/media.css'
import './styles/navigation.css'
import './styles/mobile-media.css'
import './styles/owner.css'
import './styles/reviews.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode><BrowserRouter><App /></BrowserRouter></React.StrictMode>,
)

import './styles/back-to-top.css'

