function Login({ user, setUser }) {

        const handleFormSubmit = (event) => {
        event.preventDefault(); //prevent default behavior of form after submission
        console.log("Method ran successfully!"); // confirm the method ran
        console.log("Email:", event.target.email.value);
        console.log("Password:", event.target.password.value);
  };

    return (
        <div className="main-content">
            <main>
                <h1>LOGIN</h1>

                <div className="submit-form">
                    <form onSubmit={handleFormSubmit}>
                        <div className="form-fields">
                            <label htmlFor="email">Email address:</label>
                            <input type="email" id="email" name="email" placeholder="Email" required/><br/><br/>
                        </div>

                        <div className="form-fields">
                            <label htmlFor="password">Password:</label>
                            <input type="password" id="password" name="password" placeholder="Password" required/><br/><br/><br/>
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