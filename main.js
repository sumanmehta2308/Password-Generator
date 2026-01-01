import React, {useEffect,useState} from "react";
import ReactDOM from "react-dom/client";
function Pass()
{
    const [Password,setPass]=useState("ABBFKfsdkk");
    const [length,setLength]=useState(10);
    const[numberchange,setnumber]=useState(false);
    const[charchange,setchar]=useState(false);
    function Generate()
    {
        let str="abcdefghijklmnopqrstuvmxyzABCDEFGHIJKLMNOPQRSTUVWMXYZ";
        if(numberchange)
            str+="0123456789";
        if(charchange)
            str+="+-)*&^%$#@!~"
        let pass='';
        for(let i=0;i<length;i++)
        {
           pass+=str[Math.floor(Math.random()*str.length)];
        }
        setPass(pass);
    };
    useEffect(()=>
    {
        Generate();
    },[length,numberchange,charchange])
    return ( 
        <div className="container">
            <h1 className="head ">{Password}</h1>
        <input type="range" min={5} max={50} value={length} onChange={(e)=>setLength(e.target.value)}></input>
        <div className="opt">
        <label>Length is=({length})</label>
        <input type="checkbox" defaultChecked={numberchange} onChange={()=>setnumber(!numberchange)}></input>
        <label >Number</label>
        <input type="checkbox" defaultChecked={charchange} onChange={()=>setchar(!charchange)}></input>
        <label >Character</label>
        </div>
        </div>
    );
}
 ReactDOM.createRoot(document.getElementById("root")).render(<Pass></Pass>)