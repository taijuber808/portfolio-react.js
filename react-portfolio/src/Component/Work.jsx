import React from 'react'
import image from '../assets/image-1.jpeg'
import image1 from '../assets/image-2.jpeg'
import image2 from '../assets/image-3.jpeg'


function Work() {
  return (
    <div className='Project-div' id='project' >
        <h1>MY PROJECTS</h1>
        <div className='d-flex justify-content-center gap-5 pt-4'  id='project.index'>
        <div className="card" style={{width:"18rem"}}>
            <img src={image} height={150} alt="" />
  <div className="card-body">
    <h5 className="card-title">Lenskart App</h5>
    <p className="card-text">Lenskart inspired eyewear shopping UI project.</p>
    <a href="https://www.lenskart.com/" className="btn btn-primary" target='_blank'>View</a>
  </div>
</div>
  <div className="card" style={{width:"18rem"}}>
            <img src={image1} alt="" />
  <div className="card-body">
    <h5 className="card-title">Myntra App</h5>
    <p className="card-text">Myntra inspired online fashion shopping UI project.</p>
    <a href="https://www.myntra.com/" className="btn btn-primary" target='_blank'>View</a>
  </div>
</div>
  <div className="card" style={{width:"18rem"}}>
            <img src={image2} alt="" />
  <div className="card-body">
    <h5 className="card-title">Swiggy App</h5>
    <p className="card-text">Swiggy inspired online food delivery UI project.</p>
    <a href="https://www.swiggy.com/" className="btn btn-primary" target='_blank'>View</a>
  </div>
 </div>
</div>
    </div>
  )
}

export default Work