
function Star({StarRate, StarC, Rating}) {
    

  return (
    <>
    
        <div>
           <span className= {StarC<=Rating ? "active" : "inactive"}><a onClick={()=>StarRate(StarC)}>{'\u2605'}</a></span>
        </div>
    </>
  )
}

export default Star
