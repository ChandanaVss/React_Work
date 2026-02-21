// function Child(p){
//     console.log(p)
//     return(
//         <div>
//            <h1>This is child component{p.data} {p.location} {p.sk} {p.st}</h1>
//         </div>
//     )
// }      
// export default Child


// second way of conditional rendering


// function Child({data,location,sk,st}){
//     console.log(data,location,sk,st)
//     return(
//         <div>
//             <h1>{data}{location}{sk}{st}</h1>
//         </div>

//     )
// }
// export default Child


// condutional rendering

function Child(){
    return(
        <div>
            <h3>This is child for false stmt</h3>
        </div>
    )
}
export default Child