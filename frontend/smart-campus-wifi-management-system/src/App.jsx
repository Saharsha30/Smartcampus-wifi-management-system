import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes,Route, Navigate } from 'react-router-dom'
import Login from "./pages/Login"
import Dashboard from './pages/Dashboard'
import { useUserStore } from './stores/useUserStore'
import { Toaster } from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'



function App() {

  const {user} = useUserStore()


  
  return (
     <div>

    

      <Routes>

        <Route path = '/login'element={ <Login></Login>}></Route>
        <Route path = '/' element={!user? <Navigate to={"/login"}/> :<Dashboard></Dashboard>}> </Route>




      </Routes>

           <Toaster />

     


     </div>
  )
}

export default App
