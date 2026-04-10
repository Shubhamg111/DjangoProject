import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

const App = () => {
   const [post, setPost]  = useState([])

   useEffect(()=>{
     axios.get('http://127.0.0.1:8000/api/post?format=json')
     .then(res=> setPost(res.data))
     .catch(err=> console.log(err))

   }, [])
  return (
    <>
      <header>Header</header>
      <div className="container my-5">
        <h2>All Posts</h2>
        <hr />
        <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4">

          {
            post.map((item)=>(
              <div className="col">
                <div className="card">
                  <img src={item.image} className="card-img-top" alt="..." />
                    <div className="card-body">
                      <h5 className="card-title">{item.title}</h5>
                      <Link to={`/postview/${item.id}`} className="card-text btn btn-info btn-sm">View More</Link>
                    </div>
                </div>
              </div>

            ))
          }

        </div>
      </div>
      <footer>Footer</footer>

    </>
  )
}

export default App
