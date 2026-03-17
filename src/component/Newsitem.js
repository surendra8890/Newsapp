import { element } from 'prop-types';
import React, { Component } from 'react'

 const Newsitem=(props)=>{
  
 
    let{title, description,imageurl,url,author,date,source}=props;
    return(
      <div className="container my-3">
        <div className="card" >
  <img src={imageurl} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title">{title} <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{left: '90%',zIndex:'1'}}>
   {source}

    </span><span className="badge rounded-pill text-bg-success">Success</span></h5>
    <p className="card-text">{description}....</p>
      <p className="card-text"><small className="text-body-secondary">by {!author?"unknown":author} on {new Date(date).toLocaleDateString()}</small></p>
    <a href={url} target='_blank' className="btn  btn-sm btn-dark">Go somewhere</a>
  </div>
</div>
      </div>
    )
  
}

export default Newsitem
