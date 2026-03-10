import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Toaster } from 'react-hot-toast'
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import Login from './components/Login'
import Signup from './components/Signup'
import Dashboard from './components/Dashboard'
import AddAdmission from './components/AddAdmission'
import CreateBatch from './components/CreateBatch'
import ViewAdmissions from './components/ViewAdmissions'
import ViewBatches from './components/ViewBatches'


function App() {


  return (
    <>
      <Toaster position="top-center" />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path='/signup' element={<Signup />} />
          <Route path='/dashboard' element={<Dashboard/>}/>
          <Route path='/add-admission' element={<AddAdmission/>}/>
          <Route path='/add-batch' element={<CreateBatch/>}/>
          <Route path='/view-admissions' element={<ViewAdmissions/>}/>
          <Route path='/view-batches' element={<ViewBatches/>}/>
        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App