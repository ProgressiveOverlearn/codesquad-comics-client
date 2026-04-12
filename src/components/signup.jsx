import { useNavigate } from "react-router-dom";

function Signup({ user, setUser }) {

    const navigate = useNavigate();

    const handleFormSubmit = (event) => {
        event.preventDefault(); //prevent default behavior of form after submission
        console.log("Method ran successfully!"); // confirm the method ran
        console.log("First Name:", event.target.firstName.value);
        console.log("Last Name:", event.target.lastName.value);
        console.log("Email:", event.target.email.value);
        console.log("Password:", event.target.password.value);

        // info to submit after trying to log in
        const body = {
            firstName: event.target.firstName.value,
            lastName: event.target.lastName.value,
            email: event.target.email.value,
            password: event.target.password.value,
        }
         
        // database url for signing up
        fetch("https://course-project-codesquad-comics-server.onrender.com/signup", {
            method: "POST",
            headers: {
                "Content-type": "application/json",
            },
            body: JSON.stringify(body),
        })

            // .then(response => response.json())
            .then(data => {
                console.log(data);
                localStorage.setItem("user", JSON.stringify(body)); // set the user to the combination of info provided
                navigate("/admin");
            })
            .catch(error => console.error(error)) // throw an error if an issue occurred
    };
    
    return (
        <div className="main-content">
            <main>
                <h1>SIGN UP</h1>

                <div className="submit-form">
                    <form onSubmit={handleFormSubmit}>
                        <div className="form-fields">
                            <label htmlFor="firstName">First Name:</label>
                            <input type="text" id="firstName" name="firstName" placeholder="First Name" required></input><br/><br/>
                        </div>

                        <div className="form-fields">
                            <label htmlFor="lastName">Last Name:</label>
                            <input type="text" id="lastName" name="lastName" placeholder="Last name" required></input><br/><br/>
                        </div>

                        <div className="form-fields">
                            <label htmlFor="email">Email address:</label>
                            <input type="email" id="email" name="email" placeholder="Email" required></input><br/><br/>
                        </div>

                        <div className="form-fields">
                            <label htmlFor="password">Password:</label>
                            <input type="password" id="password" name="password" placeholder="Password" required></input><br/><br/><br/>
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