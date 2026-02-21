import Dashboard from "./Dashboard"
// import Child from "./Child"

// one way data flow/binding


// import Child from "./Child"
// function App(){
//   let a=10
//   let loc='hyd'
//   let status=true
//   let details={id:1,name:'chandana'}
//   let skills=['python','sql']
//   return(
//     <div>
//       <Child data={a} location={loc} st={status} de={details} sk={skills}/>
//       {/* <input width="100px"/> */}
//     </div>
//   )
// }
// export default App



// condtional rendering using ternary operator

// function App() {
//     let statuslogin = false
//     return (
//         <div>
//             <h1>{statuslogin ? <Dashboard /> : <Child />}</h1>
//         </div>
//     )
// }
// export default App


// conditional rendering using if else 

function App() {
    let statuslogin=Number(prompt("enter number in 1-5"))
    if (statuslogin==1){
        return <Dashboard v={statuslogin}/>
    }else if(statuslogin==2){
        return <Dashboard v={statuslogin}/>
    }else if(statuslogin==3){
        return <Dashboard v={statuslogin}/>
    }else if(statuslogin==4){
        return <Dashboard v={statuslogin}/>
    }else if(statuslogin==5){
        return <Dashboard v={statuslogin}/>
    }else{
        return "not reachable"
    }
}
export default App