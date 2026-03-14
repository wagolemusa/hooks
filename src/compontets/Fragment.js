import React from "react";

import { Fragment } from 'react'

const posts = [
    { id: 1, title: 'An update', body: "It's been a while since I posted..." },
    { id: 2, title: 'My new blog', body: 'I am starting a new blog!' }
  ];



export default function Blogs() {

    return(
        <>
         <div className="container">
            {
                posts.map(post => 
                    <Fragment key={post.id}>
                    <h2>{post.title}</h2> 
                    <p>{post.body} </p>
                    </Fragment>

                )
            }
         </div>
        </>
    ) 
    
}


