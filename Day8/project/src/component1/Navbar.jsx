import React from 'react'

const Navbar = ({state,setState}) => {
  return (
    <div>
        <div style={{backgroundColor:"orange",}}>
            <div style={{display:"flex",flexDirection:"row", justifyContent:"space-between"}}>
                <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/static-assets/images/swiggy_logo_white.png" alt="logoimg" style={{height:"10vh",width:"10vw"}}/>
                
                <div style={{display:"flex",flexDirection:"row",gap:"30px",margin:"20px",color:"white"}}>
                    <p><b>Swiggy coporate</b></p>
                    <p><b>Partner with us</b></p>
                    <button style={{backgroundColor:"orange",color:"white",height:"6vh",width:"10vw",borderRadius:"10px"}}>Get The App↗️</button>
                    <button  style={{backgroundColor:"black",color:"white",height:"6vh",width:"7vw",borderRadius:"10px"}}>Sign in</button>
                     <button onClick={()=>{setState(!state)}} style={{backgroundColor:"black",color:"white",height:"6vh",width:"7vw",borderRadius:"10px"}}>Login</button>

                </div>
            </div>
            <br />
            <br /><br /><br />
             <div style={{display:"flex",flexDirection:"row",justifyContent:"center",gap:"20px"}}>
            <button style={{borderRadius:"8px",height:"5vh",width:"15vw",border:"none"}}><b>📍Enter your delivery location🔽</b></button>
            <button style={{borderRadius:"8px",height:"5vh",width:"17vw",border:"none"}}><b>Search for restaurant,Item or more 🔍</b></button>
        </div>
        <br /><br /><br />

        <div style={{display:"flex",flexDirection:"row"}}>
            <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png" alt="img" style={{height:"300px",width:"300px"}} />
                                        <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/faa6d07d-e43c-4aa1-90d8-eda6c14e467d_Food2BU.png" alt="foodimg1" style={{height:"35vh",width:"35vw"}}/>
                     <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/7a7904a7-e0a9-4466-8226-715999664e83_IM2BU.png" alt="foodimg2" style={{height:"35vh",width:"35vw"}}/>
                     <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png" alt="foodimg3"  style={{height:"40vh",width:"20vw"}}/>

        </div>
       

        </div>

       
    </div>
  )
}

export default Navbar