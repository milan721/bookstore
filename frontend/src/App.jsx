
import { Route,Routes } from "react-router-dom"
import Home from "./users/pages/Home"
import Auth from "./pages/Auth"
import PagenotFound from "./pages/PagenotFound"
import { useEffect, useState } from "react"
import Preloader from "./components/Preloader"
import AllBooks from "./users/pages/AllBooks"
import Contacts from "./users/pages/Contacts"
import Careers from "./users/pages/Careers"
import Profile from "./users/pages/Profile"
import AdminHome from "./admin/pages/AdminHome"
import AdminCareers from "./admin/pages/AdminCareers"
import AdminBooks from "./admin/pages/AdminBooks"
import AdminSettings from "./admin/pages/AdminSettings"
import ViewBook from "./users/pages/ViewBook"

function App() {


  const [isLoading, setIsLoading] = useState(true)

  useEffect(()=>{
    setTimeout(()=>{
      setIsLoading(false)
    },5000)
  })
  

  return (
    <>
      
        <Routes>
          <Route path='/' element={ isLoading ? <Preloader/> : <Home/>}/>
          <Route path='/login' element={<Auth/>}/>
          <Route path='/register' element={<Auth register/>}/>
          <Route path='/all-books' element={<AllBooks/>}/>
          <Route path='/*' element={<PagenotFound/>}/>
          <Route path='/contacts' element={<Contacts/>}/>

          <Route path='/view-book/:id' element={<ViewBook/>}/>

          {/* <Route path='/careers' element={<Careers/>}/> */}
          <Route path='/admin-home' element={isLoading ? <Preloader/> : <AdminHome/>}/>
          {/* <Route path='/admin-careers' element={<AdminCareers/>}/> */}
          <Route path='/admin-books' element={<AdminBooks/>}/>
          <Route path='/admin-settings' element={<AdminSettings/>}/>

          <Route path='/profile' element={<Profile/>}/>
          {/* /* any other url other than above mentioned */}
        </Routes>
      
    </>
  )
}

export default App
