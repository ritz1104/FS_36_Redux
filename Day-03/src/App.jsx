import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { userAsync } from './redux/slice/userSlice'

const App = () => {

  const {user,loading,error}= useSelector((state)=>state.user)

  console.log(user)

  const dispatch = useDispatch()

  useEffect(()=>{
    dispatch(userAsync())
  },[dispatch])


  if(loading){
    return  <p>Loadinggg...</p>
  }else{
    return (
    <div>App</div>
  )
  }
  
}

export default App