// function ListRendering({sk,nul,numb,undefi}){
//     return(
//         <div>
//             <h3>this is list rendering {sk} {nul} {numb} {undefi}</h3>

//         </div>
//     )
// }
// export default ListRendering


// list rendering for non primitives


function ListRendering({d}){
    console.log(d)
    return(
        <div>
            <h3>this is list rendering
                {d.map((value,index)=>{
                    return(
                        <div>
                            <h1>index:--{index}</h1>
                            <h2>{value.id}</h2>
                            <h2>{value.name}</h2>
                        </div>
                    )
                })}</h3>
        </div>
    )
}
export default ListRendering

