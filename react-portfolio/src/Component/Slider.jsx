import React from 'react'

export function Slider() {
  return (
    <div id="carouselExampleControls" className="carousel slide" data-bs-ride="carousel">

  <div className="carousel-inner">

    <div className="carousel-item active">
      <div className="slider">
        <h1>I am Juber Tai 👋</h1>
        <h5>React Developer | UI Designer 🚀</h5>
            <a href="#contact" className="btn btn-primary mt-3">
      Contact Me
    </a>

      </div>
      
    </div>

    <div className="carousel-item">
      <div className="slider">
        <h1>Frontend Developer ⚡</h1>
        <p>
          I build responsive and modern web applications <br />
          Using React, JavaScript & Bootstrap
        </p>
              <a href="#project" className="btn btn-primary mt-3">
      View Project
    </a>
      </div>
    </div>

    <div className="carousel-item">
      <div className="slider">
        <h1>Let’s See My Work 🔥</h1>
        <p>
          Web Apps • UI Designs • React Projects <br />
          Built with passion & performance
        </p>
               <a href="#project" className="btn btn-primary mt-3">
      View Project
    </a>
      </div>
    </div>

  </div>

  {/* ✅ Buttons yaha hone chahiye */}
  <button
    className="carousel-control-prev"
    type="button"
    data-bs-target="#carouselExampleControls"
    data-bs-slide="prev"
  >
    <span className="carousel-control-prev-icon"></span>
  </button>

  <button
    className="carousel-control-next"
    type="button"
    data-bs-target="#carouselExampleControls"
    data-bs-slide="next"
  >
    <span className="carousel-control-next-icon"></span>
  </button>
</div>
  )
}

export default Slider