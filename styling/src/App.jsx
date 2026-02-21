// 3 types of styling


import "./App.css"
const h3styling={
  color:"red",
  backgroundColor:"black"
}
function App(){
  return (
    <div>
      <h1 style={{backgroundColor:"yellow",padding:"20px"}}>This is chandana</h1>
      <h3 style={h3styling}>I am in hyd</h3>
      <h3 id="learning">I am learning python full stack</h3>
    </div>
  )
}
export default App