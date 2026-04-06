// Importing data for the component to use
import booksData from '../data/books';
import { useState, useEffect } from 'react';

function Admin() {

    const [books, setBooks] = useState([]);

    // set the books to the imported data after render
    useEffect(() => {
    setBooks(booksData);
  }, []);
    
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
                                    <td><button className="blue-button">EDIT</button></td>
                                    <td><button className="yellow-button">DELETE</button></td>
                                    </tr>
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