import React, {useReducer} from 'react';

const initialstate = {
    count: 0
}

const reducer = (state, action)=>{
    switch(action.type){
        case 'increment':
          return {...state, count: state.count+1}
        case 'decrement':
            return {...state, count: state.count -1}
        case 'reset':
            return initialstate;
        case 'default':
            return {...state, count: state.count}
    }
}

const CounterThree = ()=>{

    const[state, dispatch] = useReducer(reducer, initialstate);

    return(
        <div>
            <h3>Counter Three</h3>
            <p>{state.count}</p>
            <button onClick={()=>dispatch({type : 'increment'})}>Increment</button>
            <button onClick={()=>dispatch({type : 'decrement'})}>Decrement</button>
            <button onClick={()=>dispatch({type : 'reset'})}>Reset</button>
        </div>
    )
}

export default CounterThree;