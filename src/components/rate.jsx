import { useState } from "react";

function Rate({updateValue, index}) {
 
    const starRate = [1, 2, 3, 4, 5];
    const [rating, setRating] = useState(0);
   
    const picRate = (star)=>{

        setRating(star);
        updateValue(index, star);

    };
    

  return (
    <>
    
        <div>
            <div className="star">
                {starRate.map((star, i) =>(
                    <span key={i} className= {star<=rating ? "active" : "inactive"}><a onClick={()=>picRate(star)}>{'\u2605'}</a></span>
                ))}
            </div>
            
        </div>
    </>
  )
}

export default Rate
