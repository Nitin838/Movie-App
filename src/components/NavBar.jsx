import { Link } from "react-router-dom"
import "../css/navbar.css"

function NavBar() {
    return <nav className="nav-bar">
        <div className="navbar-brand">
            <Link to="/">MovieApp</Link>
        </div>
        <div className="navbar-links">
            <Link to="/">Home</Link>
            <Link to="/favourites">Favourites</Link>
        </div>
    </nav>
}

export default NavBar