import React from 'react'
import {useSelector,useDispatch} from 'react-redux'
import { decrement, increment } from '../redux/slice/counterSlice'
const Counter = () => {

    const {value} = useSelector((state)=>state.counter)

    console.log(value)

    const dispatch = useDispatch()


  return (
    <div>Counter - {value}
        <button onClick={()=>{
            dispatch(increment())
        }} style={{margin:"10px"}}>Increment</button>
        <button onClick={()=>{
          dispatch(decrement())
        }} style={{margin:"10px"}}>Decrement</button>
    </div>
  )
}

export default Counter