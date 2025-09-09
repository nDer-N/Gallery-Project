import { useState } from "react";
import Star from "./star";

function Rate2({updateValue, index}) {
 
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

                   <Star key={i} StarRate={picRate} StarC={star} Rating={rating}  />
                ))}
            </div>
            
        </div>
    </>
  )
}

export default Rate2
