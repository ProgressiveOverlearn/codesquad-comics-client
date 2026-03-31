function Login() {
    return (
        <div className="main-content">
            <main>
                <h1>LOGIN</h1>

                <div className="submit-form">
                    <form>
                        <div className="form-fields">
                            <label htmlFor="email">Email address:</label>
                            <input type="email" id="email" name="email" placeholder="Email"/><br/><br/>
                        </div>

                        <div className="form-fields">
                            <label htmlFor="password">Password:</label>
                            <input type="password" id="password" name="password" placeholder="Password"/><br/><br/><br/>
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

export default Login;