// // import React, { useState } from 'react'

// // function Watch() {
// //     const [state,setState]=useState(0.0)
// //     function display() {
// //       setState(state+1)
                  
// //       //  setState(state+1)
// //       //   setState(0)
// //     }
// //     function pause() {
      
// //       //  setState(display)
      
// //     }

// //     function reset() {
// //       setState(0)
      
// //     }
// //   return (
// //     <div>
// //       <h1>{state}</h1>
// //       <button type="button" onClick={display} >start</button>
// //       <button type="button"  onClick={pause} >pause</button>
// //       <button type="button"  onClick={reset} >reset</button>
// //     </div>
// //   )
// // }

// // export default Watch



// import React, { useState, useRef } from "react";
// // import "./App.css";

// function Watch() {
//   const [time, setTime] = useState(0);
//   const [isRunning, setIsRunning] = useState(false);
//   const timerRef = useRef(null);

//   // Start the stopwatch
//   const start = () => {
//     if (!isRunning) {
//       setIsRunning(true);
//       const startTime = Date.now() - time;
//       timerRef.current = setInterval(() => {
//         setTime(Date.now() - startTime);
//       }, 100);
//     }
//   };

//   // Pause the stopwatch
//   const pause = () => {
//     clearInterval(timerRef.current);
//     setIsRunning(false);
//   };

//   // Reset the stopwatch
//   const reset = () => {
//     clearInterval(timerRef.current);
//     setIsRunning(false);
//     setTime(0);
//   };

//   return (
//     <div className="container">
//       <h1>Stopwatch</h1>
//       <h2>{(time / 1000).toFixed(1)}s</h2>

//       <div className="buttons">
//         <button onClick={start}>Start</button>
//         <button onClick={pause}>Pause</button>
//         <button onClick={reset}>Reset</button>
//       </div>
//     </div>
//   );
// }

// export default Watch;




import React, { useState, useEffect } from "react";

function Watch() {
  
  const [time, setTime] = useState(0);
  const [run, setRun] = useState(false); 

 
  useEffect(() => {
        let time;
    if (run) {
      time = setInterval(() => {
        setTime((prevTime) => prevTime + 1);  
      }, 1000);
    } else {
      clearInterval(time); 
    }
    return () => clearInterval(time); 
  }, [run]);


  function Start() {
    setRun(true);
  }

  function Pause() {
    setRun(false);
  }

  function Reset() {
    setRun(false);
    setTime(0);
  }


  return (
    <div>
      <h2>Simple Stopwatch</h2>
      <h1>{time}</h1>

      <button onClick={Start}>
        Start
      </button>

      <button
        onClick={Pause}
      >
        Pause
      </button>

      <button
        onClick={Reset}
      >
        Reset
      </button>
    </div>
  );
}

export default Watch;