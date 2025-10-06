import React from 'react'
import { Route, Routes } from 'react-router'
import Home from './pages/home/Home'
import Admin from './pages/admin/Admin'
import Signup from './pages/auth/Signup'
import Signin from './pages/auth/Signin'

export default function RouterConfig() {
  return (
    <Routes>
        <Route path='*' element={<Home/>}/>
        <Route path='/admin' element={<Admin/>}/>

        <Route path='/signup' element={<Signup/>}/>
        <Route path='/signin' element={<Signin/>}/>
    </Routes>
  )
}
