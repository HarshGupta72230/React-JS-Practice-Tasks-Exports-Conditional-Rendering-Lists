// Task 3
// Combine both exports in one file
// import React from 'react'
// import Utils,{ square } from './component/Utils'

// const App = () => {
//   return (
//     <div>
//       <h1>{Utils("Harsh")}</h1>
//       <h1>{square(3)}</h1>
//     </div>
//   )
// }

// export default App



// Task 6 — Conditional (JSX)
//  Show:
// “Welcome” if true
// “Login” if false

// import React from "react";

// const App = () => {
//   const isLoggedIn = true;

//   return (
//     <div>
//       <h2>{isLoggedIn ? "Welcome" : "Login"}</h2>
//     </div>
//   );
// }

// export default App;


// Task 7 — List

// Create array:
// ["HTML", "CSS", "JS"]

//  Show in <ul>


// import React from "react";

// const App = () => {
//   const subjects= ["Physics", "Chemistry", "Math"];
//   return (
//     <div>
//       <ul>
//         {subjects.map((value, index) => (
//           <li key={index}>{value}</li>
//         ))}
//       </ul>
//     </div>
//   )
// }

// export default App;