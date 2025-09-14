import './First.css'
import { Routes,Route, Outlet } from 'react-router-dom';
import Header from './component/header/Header';
import Login from './component/login/Login';
import Home from './component/home/Home';
import Contact from './component/contact/Contact';
import About from './component/about/About';
import Register from './component/register/Register';

function MainLayout(){
  return(
    <>
    <Header/>
    <Outlet/>
    </>
  )
}

function AuthLayout(){
  return(
    <>
    <Outlet/>
    </>
  )
}

function First() {
  return (
      <Routes>
        {/* With header */}
        <Route element={<MainLayout/>}>
          <Route path="/" element={<Home />} />
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/about' element={<About/>}/>
        </Route>


        <Route element={<AuthLayout/>}>
          <Route path='/login' element={<Login/>}/>
          <Route path='/registration' element={<Register/>}/>
        </Route>
      </Routes>
  )
}
export default First;
