import { useNavigate } from "react-router-dom";
import { Link } from 'react-router-dom';

function Header({ user, setUser }) {

    const navigate = useNavigate();
    
    const handleLogout = (event) => {
        fetch("https://course-project-codesquad-comics-server.onrender.com/logout")
        .then(response => response.json())
            .then(data => {
                console.log(data)
                setUser({}) // set user to an empty array
                localStorage.removeItem("user"); // remove the user from the local storage
                navigate("/"); // then move to the home page
            })
            .catch(error => {
                console.error(error);
                navigate("/admin");
            });
    }

    return (
        <header className="header-flex">
            <Link to="/"><img className="header-logo" src="images/CodeSquad-Comics-logo.jpg" alt="logo of codesquad comics"/></Link>
            <nav className="nav-flex">
                <ul>
                    <li><Link to="/">HOME</Link></li>
                    <li><Link to="/about">ABOUT</Link></li>
                    {user.username ? (
                    <>
                        <li><Link to="/admin">ADMIN</Link></li>
                        <li><a href="#" onClick={handleLogout}>LOGOUT</a></li>
                    </>
                    ) : (
                    <li><Link to="/login">LOGIN</Link></li>
                    )}
                </ul>

                <Link to="javascript:void(0);" className="menu-icon">
                    <i className="fa-solid fa-bars"></i>
                </Link>
            </nav>
        </header>
    )
}

export default Header;