import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { Provider } from 'react-redux'
import Store from './app/store.js'
// import { Toast } from 'react-toastify/dist/components/Toast.js'
import { Toaster } from 'react-hot-toast'
import { ChakraProvider } from '@chakra-ui/react'
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={Store}>
      <Toaster position='top-center' reverseOrder={false} />
      <ChakraProvider>

        <App />
      </ChakraProvider>
    </Provider>
  </React.StrictMode>,
)
