/*import { useState } from "react";
 function App(){
  let[student,setStudent]=useState("Haarika");
  let[age,setAge]=useState("20");
  let name="Lakkeytha";
  function change(){
    setStudent("Kaviya");
    name="Harini";
    console.log(name);
  }
  function changeAge(){
    setAge("19");
  }
  return(
    <> 
    <h1>{student}</h1>
    <h1>{age}</h1>
    <button onClick= {change}>Change Name</button><br></br>
    <button onClick={changeAge}>Change Age</button>
    </>
  )
}
*/

import Mobiles from "./components/Mobiles";
import Watches from "./components/Watches";
function App() {
  return (
    <>
      <Watches />
      <Mobiles />
    </>
  );
}
export default App;
