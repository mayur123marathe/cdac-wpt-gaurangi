import React, { useState } from "react";

export default function Addition(){

    const [result, setResult] = useState(0)
    // let result =0

    function submitForm(e){
       e.preventDefault();

       var num1 = Number(e.target.num1.value);
       var num2 = Number(e.target.num2.value);
       setResult(num1+num2)
       
    }
    console.log(result)

    return(<>
    <form onSubmit={submitForm}>
        <input placeholder="Enter A number" name="num1" type="number"></input>
        <input placeholder="Enter A number" name="num2" type="number"></input>
        <button type="submit">Submit</button>
    </form>
    <div>{result}</div>
    </>)
}



