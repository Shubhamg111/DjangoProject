import React from 'react'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import App from './App'
import First from './First'
import PostView from './PostView'

const Myroute = () => {
  return (
    <BrowserRouter>
        <Routes>
            <Route path='/' element={<App/>} />
            <Route path='/postview/:post_id' element={<PostView/>} />
        </Routes>
      
    </BrowserRouter>
  )
}

export default Myroute
