function Footer() {
    return (
        <footer>
            <div className="nav-footer">
                <div className="nav-footer-column">
                    <h3>VISIT US</h3>
                    <p>CodeSquad Comics<br/>123 Dorchester Avenue<br/>Boston, MA 02124</p>
                </div>

                <div className="nav-footer-column">
                    <h3>LINKS</h3>
                    <a href="index.html">Home</a>
                    <a href="about.html">About</a>
                    <a href="login.html">Login</a>
                </div>

                <div className="nav-footer-column">
                    <h3>FOLLOW US</h3>
                    <div className="flex-footer-social-media">
                        <a href="https://www.facebook.com/CodeSquadOrg/" target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-facebook"></i></a>
                        <a href="https://www.instagram.com/codesquadpix/?hl=en" target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-square-instagram"></i></a>
                        <a href="https://www.linkedin.com/school/codesquad.org/" target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-linkedin"></i></a>
                    </div>
                </div>

                <div className="nav-footer-column">
                    <h3>A PRODUCT OF</h3>
                    <a href="https://www.codesquad.org" target="_blank" rel="noopener noreferrer"><img className="footer-logo" src="images/CodeSquad-logo.jpg" alt="logo of codesquad"/></a>
                </div>
            </div>
        </footer>
    )
}

export default Footer;