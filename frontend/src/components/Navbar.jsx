import './Navbar.css'
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div>
      <nav className="navbar">
        <ul>
            <li><Link to="/home">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/service">Service</Link></li>
            <li><Link to="/usestate">UseState</Link></li>
            <li><Link to="/useeffect">UseEffect</Link></li>
            <li><Link to="/form">Form</Link></li>

        </ul>
      </nav>
    </div>
  )
}

export default Navbar
