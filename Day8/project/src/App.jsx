import React from 'react'
import Navbar from './component1/Navbar'
import Body from './component1/body'
import Footer from './component1/Footer'
import Login from './component1/Login'
import { useState } from 'react'


const App = () => {
  const[state,setState]=useState(true);
  return (
    <div>
      <Navbar state={state} setState={setState} />
      {state?<Body />:<Login />}
      <Footer />



      


    </div>
  )
}

export default App