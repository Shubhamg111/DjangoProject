import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const PostView = () => {
    const params = useParams()
    let pid = params.post_id
    const [postitem, setPostItem]  = useState({})
    useEffect(()=>{
        axios.get(`http://127.0.0.1:8000/api/post/${pid}?format=json`)
        .then(res=> setPostItem(res.data))
        .catch(err=> console.log(err))
    },[])
  return (
    <>
     <h2>{postitem.title}</h2> 
     <img src={postitem.image} alt="" />
     <p>{postitem.content}</p>
    </>
  )
}

export default PostView
