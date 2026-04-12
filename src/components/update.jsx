import booksData from '../data/books';
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from "react-router-dom";

let id = booksData[0]._id;
console.log(id); // to confirm the correct object id is connected to the variable

function Update() {

    // allow us to build dynamic routing of what book to fetch to know what to view, then navigate to another page after a form
    const { bookId } = useParams();
    const navigate = useNavigate();

        const handleFormSubmit = (event) => {
        event.preventDefault(); //prevent default behavior of form after submission
        console.log("Method ran successfully!"); // confirm the method ran
        console.log("Title:", event.target.title.value);
        console.log("Author:", event.target.author.value);
        console.log("Publisher:", event.target.publisher.value);
        console.log("Genre:", event.target.genre.value);
        console.log("Pages:", event.target.pages.value);
        console.log("Rating:", event.target.rating.value);
        console.log("Synopsis:", event.target.synopsis.value);
  };
    //hold data for book
    const [book, setBook] = useState({});

    // finding the book with an array method to match the id after render
    useEffect(() => {

        fetch(`https://course-project-codesquad-comics-server.onrender.com/api/books/${bookId}`)
            .then(response => response.json())
            .then(data => {
                console.log(data);
                setBook(data);
            })
            .catch(error => console.error(error)) // throw an error if an issue occurred
        
        // const foundBook = booksData.find((book) => book._id === id);
        // setBook(foundBook);

        // handler function to hold book info after form submission
        const handleFormSubmit = (event) => {

            const body = {
                title: event.target.title.value,
                author: event.target.author.value,
                publisher: event.target.publisher.value,
                genre: event.target.genre.value,
                pages: event.target.pages.value,
                rating: event.target.rating.value,
                synopsis: event.target.synopsis.value
            }

            // put the url of the website with the book id, along with its info. it's converted into a string for JSON to be able to parse
            fetch(`https://course-project-codesquad-comics-server.onrender.com/api/books/edit/${bookId}`, {
                method: "PUT",
                headers: {
                    "Content-type": "application/json",
                },
                body: JSON.stringify(body),
            })
                .then(response => response.json())
                .then(data => {
                    console.log(data);
                    setBook(data);
                    navigate("/admin");
                })
                .catch(error => console.error(error));
        }

  }, []);

    return (
        <div className="main-content">
            <main>
                <h1>UPDATE COMIC</h1>

                <form onSubmit={handleFormSubmit}>
                    <div className="form-fields">
                        <label htmlFor="title">Title:</label>
                        <input type="text" id="title" name="title" placeholder="title value stored in the database" required/><br/><br/>
                    </div>

                    <div className="form-fields">
                        <label htmlFor="author">Author:</label>
                        <input type="text" id="author" name="author" placeholder="author value stored in the database" required/><br/><br/>
                    </div>

                    <div className="form-fields">
                        <label htmlFor="publisher" name="publisher">Publisher:</label>
                        <select id="publisher" name="publisher" defaultValue="" required>
                            <option value="boom box">BOOM! Box</option>
                            <option value="dc comics">DC Comics</option>
                            <option value="harry abrams">Harry N. Abrams</option>
                            <option value="icon books">Icon Books</option>
                            <option value="image comics">Image Comics</option>
                            <option value="marvel">Marvel</option>
                            <option value="simon schuster">Simon & Schuster</option>
                            <option value="top shelf">Top Shelf Productions</option>
                            <option value="viz media">VIZ Media LLC</option>
                            <option value="" selected>publisher value stored in the database</option>
                        </select><br/><br/>
                    </div>

                    <div className="form-fields">
                        <label htmlFor="genre">Genre:</label>
                        <input type="text" id="genre" name="genre" placeholder="genre data stored in the database" required/><br/><br/>
                    </div>

                    <div className="form-fields">
                        <label htmlFor="pages">Number of pages:</label>
                        <input type="number" id="pages" name="pages" placeholder="255" required/><br/><br/>
                    </div>

                    <div className="form-fields">
                        <label htmlFor="rating">Rating:</label>
                        <input type="number" id="rating" name="rating" placeholder="5" required/><br/><br/>
                    </div>

                    <div className="form-fields">
                        <label htmlFor="synopsis">Synopsis:</label>
                        <textarea id="synopsis" name="synopsis" placeholder="synopsis value stored in the database" required></textarea><br/><br/><br/>
                    </div>
                    <br/>
                    <div className="center-button">
                        <button className="yellow-button" type="submit">Submit</button>
                    </div>

                </form>
            </main>
        </div>
    )
}

export default Update;