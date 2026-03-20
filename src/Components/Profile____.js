import React, {useReducer} from 'react';
const initialstate = {
    name: '',
    age: '',
    address: ''
}

const reducer = (state,action)=>{
    switch(action.type){
        case 'add':
            return {...state, name: 'samyappa', age: 38, address: 'thanjavur'}
        case 'remove':
            return initialstate

        case 'default':
           return state 
        
        

    }
}

const Profile = ()=>{
    const[state, dispatch] = useReducer(reducer , initialstate);
    return(
        <div>
            <h3>Profile</h3>
            <p>
                Name: {state.name},
                Age : {state.age},
                Address: {state.address}
            </p>
            <div>
                <button onClick={()=>dispatch({type:'add'})}>Add</button>
                <button onClick={()=>dispatch({type: 'remove'})}>Remove</button>
            </div>
        </div>
    )

}

export default Profile