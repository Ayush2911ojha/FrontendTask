import { useState } from 'react'
import UserDetail from './components/UserDetail'
import { BrowserRouter,Routes ,Route } from 'react-router-dom'
import DetailPage from './components/DetailPage'

const App = () => { 


  return (
    
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<UserDetail/>} />
        <Route path='/detail-page' element={<DetailPage />}/>
     </Routes>
    </BrowserRouter>
  )
}

export default App
