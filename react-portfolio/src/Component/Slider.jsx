import React from 'react'

export function Slider() {
  return (
    <div id="carouselExampleControls" className="carousel slide" data-bs-ride="carousel">
      
      <div className="carousel-inner">
        
        <div className="carousel-item active slide">
          <img src="https://i.ytimg.com/vi/0j0jaFgmd0c/maxresdefault.jpg" className="d-block w-100" alt="slide1" />
        </div>

        <div className="carousel-item slide">
          <img src="https://fiverr-res.cloudinary.com/images/t_main1,q_auto,f_auto,q_auto,f_auto/gigs/293771984/original/a0111121aef93ff06e204929fcede20dd2d9c18d/develop-web-application-using-react-js.png" className="d-block w-100" alt="slide2" />
        </div>

        <div className="carousel-item slide">
          <img src="https://media.slidesgo.com/storage/49934310/0-educational-portfolio-for-students.jpg" className="d-block w-100" alt="slide3" />
        </div>

      </div>

      <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="prev">
        <span className="carousel-control-prev-icon"></span>
      </button>

      <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="next">
        <span className="carousel-control-next-icon"></span>
      </button>

    </div>
  )
}

export default Slider