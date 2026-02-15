import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {Toaster} from 'sonner'
import MainMenu from './components/MainMenu.jsx'
import Login from './components/Login.jsx'
import ProtectedRoutes from './components/ProtectedRoutes.jsx'
import Home from './components/Home.jsx'
import Customers from './components/Customers.jsx'
import Exercises from './components/Exercises.jsx'
import { BrowserRouter, Link, Routes, Route } from 'react-router-dom'

function App() {

  const [auth,setAuth] = useState(null);
  const [loading,setLoading] = useState(true);

  useEffect( ()=>{
    const s = localStorage.getItem('gymnos_session_data');
    try{
      if(JSON.parse(s)){
      console.log("Values to be set",s,JSON.parse(s));
      setAuth(JSON.parse(s));
      console.log("Auth to",auth);
    } 
    }catch(e){
      console.log("exception trying to parse localstorage value",e);
    }finally{
      
      setLoading(false);
    }
  } ,[]);

  const updateAuthentication = function(authData){
    console.log("Auth data",authData);
    setAuth(authData);
    if(authData==null){
      localStorage.removeItem('gymnos_session_data');
      return;
    }
    localStorage.setItem('gymnos_session_data',JSON.stringify(authData));
  }

  if(loading) return (<div>Cargando...</div>);

  return (
    <><BrowserRouter>
    <MainMenu auth={auth} setAuth={updateAuthentication}/>
    <div className="m-5">
      <Routes>
        <Route path="/login" element={
          <Login auth={auth} setAuth={updateAuthentication}/>}/>
        <Route element={<ProtectedRoutes auth={auth}/>}>
        <Route path="/" element={<Home/>}/>
        <Route path="/exercises" element={<Exercises/>}/>
        <Route path="/customers" element={<Customers/>}/>
        </Route>
      </Routes>
      </div>
    </BrowserRouter>
    <Toaster/>
    </>
  )
}

export default App
