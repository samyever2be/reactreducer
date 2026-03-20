import React,{ useReducer } from "react";

const initialstate = 0;

const reducer = (count, action)=>{
    switch(action){
        case 'Increment':
            return count + 1;

        case 'Decrement':
            return count - 1;

        case 'Reset':
            return initialstate;
        
        default :
         return count;

    }
}
const CounterTwo = ()=>{

    const[count, dispatch] = useReducer(reducer, initialstate);

    return(
        <div>
            <p>{count}</p>
            <button onClick={()=>dispatch('Increment')}>Increment</button>
            <button onClick={()=>dispatch('Decrement')}>Decrement</button>
            <button onClick={()=>dispatch('Reset')}>Reset</button>
        </div>
    )

}

export default CounterTwo;