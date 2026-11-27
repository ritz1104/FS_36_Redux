import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { increment } from '../redux/slice/counterSlice'

const Counter = () => {

   const data = useSelector((state)=>state.counter.value)
   console.log(data)

   const dispatch  = useDispatch()
  return (
   <div>
     <div>Counter ={data}</div>
    <button onClick={
        ()=>{
           dispatch(increment())
        }
    }>Increment</button>
   </div>
  )
}

export default Counter