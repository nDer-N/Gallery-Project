//import { useState } from "react";


function Average({RateVal}) {
 
    const valueAvg = ()=>{
        RateVal();
    }
    

  return (
    <>
    <div className="boton">
        <button className="AvgButton" onClick={valueAvg}>
            AVERAGE
        </button>
        <p></p>
    </div>
   </> 
  )
}

export default Average
