import React from 'react'
import { Route, Routes } from 'react-router'

export default function RouterConfig() {
  return (
    <Routes>
        <Route path='*' element={<>Home</>}/>
    </Routes>
  )
}
