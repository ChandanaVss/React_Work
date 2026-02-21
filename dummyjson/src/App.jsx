

// import data from "./data"
// import "./App.css"

// function App(){
//   console.log(data.products)

//   return (
//     <div className="container">
//       {data.products.map((value,index)=>{
//         return (
//           <div className="card" key={index}>
//             <h5 className="title">
//               {value.title}
//             </h5>

//             <img 
//               src={value.thumbnail} 
//               alt={value.title}
//               className="image"
//             />

//             <span className="price">
//               Rs: {value.price}
//             </span>
//           </div>
//         )
//       })}
//     </div>
//   )
// }

// export default App


// for recipes

// import data from "./data"
// function App(){
//   // console.log(data,"data")
//   // console.log("vvv")
//   return (
//     <div>
//       {data.recipes.map((value,index)=>{
//         return(
//           <div>
//             <img src={value.image} width={150}/>
//             <h3>{value.name}-{index} </h3>
//           </div>
//         )
//       })}
//     </div>
//   )
// }
// export default App


// after applying inline css


import data from "./data"
import "./App.css"

function App() {
  return (
    <div style={{
      display: "flex",
      flexWrap: "wrap",
      justifyContent: "center",
      gap: "20px",
      padding: "20px"
    }}>
      {data.recipes.map((value, index) => {
        return (
          <div
            key={index}
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              padding: "15px",
              width: "200px",
              textAlign: "center",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
              backgroundColor: "#f9f9f9"
            }}
          >
            <img
              src={value.image}
              width={150}
              style={{
                borderRadius: "8px",
                marginBottom: "10px"
              }}
            />
            <h3 style={{
              fontSize: "16px",
              color: "#333"
            }}>
              {value.name} - {index}
            </h3>
          </div>
        )
      })}
    </div>
  )
}

export default App