"use client";
import Image from "next/image";
import './style.css';
import { useState } from "react";



export default function Home() {
       
     const[value,setValue]=useState('');

return (
    <div className="container">
    <div className="cal">
       <input type="text" value={value} onChange={(e)=>setValue(e.target.value)} ></input>
       <button className="butt" onClick={(e)=>setValue('')}>CL</button>
       <button className="butt" onClick={(e)=>setValue(value.slice(0,-1))}>DEL</button>
       <button className="butt" value="%" onClick={(e)=> setValue(value + "%")} >%</button>
       <button className="butt" value="/" onClick={(e)=> setValue(value + "/")}>/</button>
       <button className="butt" value="7" onClick={(e)=> setValue(value + "7")}>7</button>
       <button className="butt" value="8" onClick={(e)=> setValue(value + "8")}>8</button>
       <button className="butt" value="9" onClick={(e)=> setValue(value + "9")}>9</button>
       <button className="butt" value="*" onClick={(e)=> setValue(value + "*")}>*</button> 
       <button className="butt" value="4" onClick={(e)=> setValue(value + "4")}>4</button>   
       <button className="butt" value="5" onClick={(e)=> setValue(value + "5")}>5</button>    
       <button className="butt" value="6" onClick={(e)=> setValue(value + "6")}>6</button>  
       <button className="butt" value="-" onClick={(e)=> setValue(value + "-")}>-</button> 
       <button className="butt" value="1" onClick={(e)=> setValue(value + "1")}>1</button>
       <button className="butt" value="2" onClick={(e)=> setValue(value + "2")}>2</button>
       <button className="butt" value="3" onClick={(e)=> setValue(value + "3")}>3</button>
       <button className="butt" value="+" onClick={(e)=> setValue(value + "+")}>+</button>
       <button className="butt" value="." onClick={(e)=> setValue(value + ".")}>.</button>
       <button className="butt" value="0" onClick={(e)=> setValue(value + "0")}>0</button>
       <button className="butt1" onClick={(e)=>setValue(eval(value))}>=</button>             
    </div>
    </div>
  )
}
