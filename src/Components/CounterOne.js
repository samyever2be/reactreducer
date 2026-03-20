import React, {  useReducer} from 'react';

const CounterOne = ()=>{
   
    const initilalState = 0;
    const reducer = (count, action)=>{
        switch(action){
            case 'increment':
                return  count +1;
            case 'decrement':
                return count -1;
            case 'reset':
                return initilalState;
            default:
                return count;
        }
    }
    
    const[count, dispatch] = useReducer(reducer,  initilalState);

 
    return(
        <div>
            <h2>Reducer CounterOne</h2>
            {count}
            <button onClick={()=>dispatch('increment')}>Increment</button>
            <button onClick={()=>dispatch('decrement')}>Decrement</button>
            <button onClick={()=>dispatch('reset')}>Reset</button>
        </div>
    )
}


export default CounterOne;