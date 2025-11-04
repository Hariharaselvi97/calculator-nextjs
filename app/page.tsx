"use client";
import Image from "next/image";
import './style.css';
import { useState } from "react";



export default function Home() {
   
  const [display,setDisplay] = useState('');
  const [operand,setOperand] = useState('');
  const [operator, setOperator] = useState('');
  const [isOperatorClicked, setIsOperatorClicked] = useState(false);

  
    
  const handleNumber =(num:string) =>{
      if(isOperatorClicked){
      setDisplay(num);
      setIsOperatorClicked(false);
      }
     else{
      setDisplay(display+num)
     }
  }

 
// const handleOperator =(op:string)=>{
//     setOperand(display);
//     setOperator(op);
//     setIsOperatorClicked(true); 
// }

const handleOperator=(op:string)=>{
  if(operator && operand){
     const a=parseFloat(operand);
     const b=parseFloat(display);
     let result=0;

      if(operator ==="+"){
    result =a+b;
  }else if(operator === "-"){
    result = a-b;
  }else if(operator === "*"){
    result = a*b;
  }else if(operator === "/"){
    result = a/b;
  }
  setDisplay(result.toString());
  setOperand(result.toString())
  }else{
    setOperand(display);
  }
  setOperator(op);
  setIsOperatorClicked(true);
}

const calculate=()=>{
  const a=parseFloat(operand);
  const b=parseFloat(display);
  let result:number=0;

  if(operator ==="+"){
    result =a+b;
  }else if(operator === "-"){
    result = a-b;
  }else if(operator === "*"){
    result = a*b;
  }else if(operator === "/"){
    result = a/b;
  }
 setDisplay(result.toString());
 setOperand("");
 setOperator("");
 setIsOperatorClicked(true);
   
}

 

const clear=()=>{
 setDisplay("");
 setOperand("");
 setOperator("");
 setIsOperatorClicked(false);
}


return (

       <div className="container">
       <div className="cal">
         
    
       <input type="text" value={display} onChange={(e)=>setDisplay(e.target.value)}></input>


       <button className="butt" onClick={clear}>CL</button>
       <button className="butt" onClick={(e)=>setDisplay(display.slice(0,-1))}>DEL</button>
       <button className="butt" value="/" onClick={() => handleOperator("/")}>/</button>
       <button className="butt" value="*" onClick={() => handleOperator("*")}>*</button>
       <button className="butt" value="7" onClick={() => handleNumber("7")}>7</button>
       <button className="butt" value="8" onClick={() => handleNumber("8")}>8</button>
       <button className="butt" value="9" onClick={() => handleNumber("9")}>9</button> 
       <button className="butt" value="+" onClick={() => handleOperator("+")}>+</button>   
       <button className="butt" value="4" onClick={() => handleNumber("4")}>4</button>    
       <button className="butt" value="5" onClick={() => handleNumber("5")}>5</button>  
       <button className="butt" value="6" onClick={() => handleNumber("6")}>6</button> 
       <button className="butt" value="-" onClick={() => handleOperator("-")}>-</button>
       <button className="butt" value="1" onClick={() => handleNumber("1")}>1</button>
       <button className="butt" value="2" onClick={() => handleNumber("2")}>2</button>
       <button className="butt" value="3" onClick={() => handleNumber("3")}>3</button>
       <button className="butt" value="0" onClick={() => handleNumber("0")}>0</button>
       <button className="butt1" onClick={calculate} >=</button>
       </div>
       </div>


      

  )
}
