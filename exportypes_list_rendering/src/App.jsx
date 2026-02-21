// named and default exporting

// import {C1} from "./c1"
// import {C2} from "./c2"
// export function App(){
//   return (
//     <div>App
//        <C1/>
//        <C2/>
//     </div>
//   )
// }


// list rendering using primitive data types


// import ListRendering from "./ListRendering"
// function App(){
//   let skills=['python','sql']
//   let nu=[null,null]
//   let und=[undefined,undefined]
//   let num=[20,30,40]
//   return(
//     <div>App
//        <ListRendering sk={skills} nul={nu} numb={num} undefi={und} />
//     </div>
//   )
// }
// export default App




// list rendering using non primitive types



// import ListRendering from "./ListRendering"
// function App(){
//   let data=[{id:1,name:"chandana"},{id:2,name:"komali"}]
//   return(
//     <div>App
//        <ListRendering d={data}/>
//     </div>
//   )
// }
// export default App




// getting data from fakeapi's



import data from "./data"
// import css from "./data.css"
function App(){
  return(
    <div>
       {data.map((value,index)=>{
        return (
          <div key={index} style={{backgroundColor:"skyblue",color:"white"}}>
            <img src={value.image}/>
            <h2>{value.title}</h2>
          </div>
        )
       })}
    </div>
  )
}
export default App