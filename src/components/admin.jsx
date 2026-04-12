// Importing data for the component to use
import booksData from '../data/books';
import { useState, useEffect } from 'react';

function Admin() {

    const [books, setBooks] = useState([]);

    // set the books to the imported data after render
    useEffect(() => {
        // setBooks(booksData);
        fetch("https://course-project-codesquad-comics-server.onrender.com/api/books")
        .then(response => response.json())
            .then(data => {
                console.log(data) // checking to see where to locate the books object
                setBooks(data.data.books) // set books to the data in the books object from the api link
            })
            .catch(error => console.error(error));
    }, []);
    
    const deleteBook = (bookId) => {
        fetch(`https://course-project-codesquad-comics-server.onrender.com/api/books/delete/${bookId}`, {
            method: "delete",
        })
            .then(data => console.log(data)) // we must do something with the id later. probably match it with our entry to each of theirs to delete the book
            .catch(error => console.error(error));
    };
    
    return (
        <div className="main-content">
            <main>
                <div className="admin-flex-container">
                    <h1>ADMIN PAGE</h1>
                    <div className="center-button">
                        <a href="create.html"><button className="yellow-button">ADD NEW COMIC</button></a><br/><br/>
                    </div>

                    <div className="overflow-table">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>COMIC TITLE</th>
                                    <th>EDIT</th>
                                    <th>DELETE</th>
                                </tr>
                            </thead>
                            <tbody>
                                {books.map((book) => (
                                <tr key={book._id}>
                                    <td className="admin-table-book-titles">{book.title}</td>
                                    <td><button><a href="/update" className="blue-button">EDIT</a></button></td>
                                        <td><button onClick={() => deleteBook(book._id)} className="yellow-button">DELETE</button></td>
                                    </tr> // arrow function to WAIT until the button is CLICKED to do something
                                ))}
                                {/* <tr>
                                    <td className="admin-table-book-titles">Batman: The Dark Knight Returns</td>
                                    <td><button className="blue-button">EDIT</button></td>
                                    <td><button className="yellow-button">DELETE</button></td>
                                </tr>
                                <tr>
                                    <td className="admin-table-book-titles">Black Panther: A Nation Under Our Feet Book 1</td>
                                    <td><button className="blue-button">EDIT</button></td>
                                    <td><button className="yellow-button">DELETE</button></td>
                                </tr>
                                <tr>
                                    <td className="admin-table-book-titles">Fun Home: A Family Tragicomic</td>
                                    <td><button className="blue-button">EDIT</button></td>
                                    <td><button className="yellow-button">DELETE</button></td>
                                </tr>
                                <tr>
                                    <td className="admin-table-book-titles">Hunter X Hunter Vol. 1</td>
                                    <td><button className="blue-button">EDIT</button></td>
                                    <td><button className="yellow-button">DELETE</button></td>
                                </tr>
                                <tr>
                                    <td className="admin-table-book-titles">Lumberjanes Vol. 1</td>
                                    <td><button className="blue-button">EDIT</button></td>
                                    <td><button className="yellow-button">DELETE</button></td>
                                </tr>
                                <tr>
                                    <td className="admin-table-book-titles">March: Book One</td>
                                    <td><button className="blue-button">EDIT</button></td>
                                    <td><button className="yellow-button">DELETE</button></td>
                                </tr>
                                <tr>
                                    <td className="admin-table-book-titles">One Piece, Vol. 1: Romance Dawn</td>
                                    <td><button className="blue-button">EDIT</button></td>
                                    <td><button className="yellow-button">DELETE</button></td>
                                </tr>
                                <tr>
                                    <td className="admin-table-book-titles">Parable of the Sower</td>
                                    <td><button className="blue-button">EDIT</button></td>
                                    <td><button className="yellow-button">DELETE</button></td>
                                </tr>
                                <tr>
                                    <td className="admin-table-book-titles">Queer: A Graphic History</td>
                                    <td><button className="blue-button">EDIT</button></td>
                                    <td><button className="yellow-button">DELETE</button></td>
                                </tr>
                                <tr>
                                    <td className="admin-table-book-titles">The Walking Dead, Vol 1: Days Gone Bye</td>
                                    <td><button className="blue-button">EDIT</button></td>
                                    <td><button className="yellow-button">DELETE</button></td>
                                </tr>
                                <tr>
                                    <td className="admin-table-book-titles">Wake: The Hidden History of Women-Led Slave Revolts</td>
                                    <td><button className="blue-button">EDIT</button></td>
                                    <td><button className="yellow-button">DELETE</button></td>
                                </tr>
                                <tr>
                                    <td className="admin-table-book-titles">Watchmen</td>
                                    <td><button className="blue-button">EDIT</button></td>
                                    <td><button className="yellow-button">DELETE</button></td>
                                </tr> */}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>

    )
}

export default Admin;