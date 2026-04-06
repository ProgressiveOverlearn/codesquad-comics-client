function Header({user, setUser}) {
    return (
        <header className="header-flex">
            <a href="index.html"><img className="header-logo" src="images/CodeSquad-Comics-logo.jpg" alt="logo of codesquad comics"/></a>
            <nav className="nav-flex">
                <ul>
                    <li><a href="#">HOME</a></li>
                    <li><a href="#">ABOUT</a></li>
                    <li><a href="#">LOGIN</a></li>
                </ul>

                <a href="javascript:void(0);" className="menu-icon">
                    <i className="fa-solid fa-bars"></i>
                </a>
            </nav>
        </header>
    )
}

export default Header;