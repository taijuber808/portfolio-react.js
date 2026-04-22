
export function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark  fixed-top" >
      <div className="container">

        <a className="navbar-brand fs-4" href="#">
         <h3>Juber</h3>
        </a>


        <div className="collapse navbar-collapse nav-div" id="navbarNav">
          <ul className="navbar-nav me-auto">

            <li className="nav-item ">
              <a className="nav-link active" href="#">Home</a>
            </li>

            <li className="nav-item">
              <a className="nav-link active" href="#">About</a>
            </li>

             <li className="nav-item">
              <a className="nav-link active " href="#project"  >Project</a>
            </li>

              <li className="nav-item">
              <a className="nav-link active" href="#footer">Contact</a>
            </li>

          </ul>

        <button type="button" className="btn btn-primary">Resume</button>

        </div>
      </div>
    </nav>
  );
}

export default Header;