"use client";
import Image from "next/image";
import './style.css';
import { useState } from "react";



export default function Home() {
       
  const[val,setVal]=useState('');
  return (
    <div className="container">
      <div className="cal">
      
      <input type="text" ></input>
      
       <button className="butt">CL</button>
       <button className="butt">DEL</button>
       <button className="butt" >%</button>
       <button className="butt">/</button>
       <button className="butt" value="7" onClick={(e)=> setVal(val + e.target)}>7</button>
       <button className="butt">8</button>
       <button className="butt">9</button>
       <button className="butt">*</button> 
       <button className="butt">4</button>   
       <button className="butt">5</button>    
       <button className="butt">6</button>  
       <button className="butt">-</button> 
       <button className="butt">1</button>
       <button className="butt">2</button>
       <button className="butt">3</button>
       <button className="butt">+</button>
       <button className="butt">.</button>
       <button className="butt">0</button>
       <button className="butt1">=</button>
                 
    </div>
    </div>


  )
}
