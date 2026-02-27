import React from 'react'

const Login = () => {
  return (
  <div style={{background:"pink",height:"350px",width:"350px", padding:"20px", marginTop:"20px",borderRadius:"20px"}}>
      <div className='login-main-parent'>
      <div className='loginpage-style' style={{display:"flex",flexDirection:"column",}} >
        <label htmlFor="" style={{fontSize:"30px"}}><i>Username</i></label><br /> 
        <input type="email" placeholder='enter your email' style={{width:"18vw",height:"5vh",borderRadius:"10px",border:"none"}} /> <br /> 
        <label htmlFor="" style={{fontSize:"30px" ,marginTop:"10px"}}><i>password</i></label> <br />
        <input type="password" placeholder='enter your password' style={{width:"18vw",height:"5vh",borderRadius:"10px",border:"none"}} />

        <br />
      <button style={{width:"18vw",fontSize:"30px",textAlign:"center",marginTop:"15px",padding:"10px", background: "linear-gradient(grey,white)",border:"none"}}><b>Submit</b> </button>
      </div>
    </div>
  </div>
  )
}

export default Login