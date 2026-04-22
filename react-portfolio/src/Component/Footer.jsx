import React from 'react'

export function Footer() {
    return (
        <>
            <footer className="bg-dark text-light text-center p-3" id='footer'>
                <h3>React Js</h3>
                <h4>Frontend Developer | React Developer</h4>

                <div className='footer-div'>

                    <div className='div-1'>
                        <p><a href="">Home</a></p>
                        <p><a href="">About</a></p>
                        <p><a href="#project">Project</a></p>
                        <p><a href="#footer">Contact</a></p>
                    </div>

                    <div className='div-2'>
                        <i className="bi bi-github"></i>
                        <i className="bi bi-instagram"></i>
                        <i className="bi bi-linkedin"></i>

                    </div>

                    <div className='div-3'>
                        <p>Git Hub</p>
                        <p>Linkedin</p>
                        <p>Instagram</p>

                    </div>

                </div>
            </footer>
        </>
    )
}

export default Footer