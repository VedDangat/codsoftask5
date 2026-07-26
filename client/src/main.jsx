import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import App from './App.jsx'
import store from './store/store'
import './index.css'
import AOS from 'aos'
import 'aos/dist/aos.css'

// Initialize AOS (Animate on Scroll)
AOS.init({
  duration: 800,
  once: true,
  offset: 50,
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>,
)
