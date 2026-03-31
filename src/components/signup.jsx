function Signup() {
    return (
        <div className="main-content">
            <main>
                <h1>SIGN UP</h1>

                <div className="submit-form">
                    <form>
                        <div className="form-fields">
                            <label htmlFor="firstName">First Name:</label>
                            <input type="text" id="first-name" name="first-name" placeholder="First Name"></input><br/><br/>
                        </div>

                        <div className="form-fields">
                            <label htmlFor="lastName">Last Name:</label>
                            <input type="text" id="last-name" name="last-name" placeholder="Last name"></input><br/><br/>
                        </div>

                        <div className="form-fields">
                            <label htmlFor="email">Email address:</label>
                            <input type="email" id="email" name="email" placeholder="Email"></input><br/><br/>
                        </div>

                        <div className="form-fields">
                            <label htmlFor="password">Password:</label>
                            <input type="password" id="password" name="password" placeholder="Password"></input><br/><br/><br/>
                        </div>

                        <div className="center-button">
                            <button className="yellow-button" type="submit">Submit</button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    )
}

export default Signup;