//import { useState } from "react";


function Send({onClick, children}) {
 

    

  return (
    <>
    <div className="boton">
        <button className="AvgButton" onClick={()=>onClick()}>
            {children}
        </button>
        <p></p>
    </div>
   </> 
  )
}

export default Send
