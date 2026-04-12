// Importing data for the component to use
import booksData from '../data/books';
import { useState, useEffect } from 'react';


function Home() {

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

    return (
        <div className="main-content">
            <main>
                <h1>CODESQUAD COMICS</h1>
                <p>CodeSquad Comics is a collection of graphic novels read by Miguel Melendez. The site is intended to display comic book covers along with information about each book, including the author, a rating, and other details about the graphic novel. Browse through the complete collection below. Click on the cover image or the Details link to see even more information about each graphic novel, including the publisher, genre, number of pages, and a brief synopsis. The About page includes metadata about this collection. Login is only available to the site administrator at this time.</p>


            <div className="main-content">
                <h1 className="second-heading">COMPLETE COLLECTION</h1>
                
                {/* Map arrow function to take each instance of the books object and create a container and elements to hold the information with attributes for each comic */}
                <div className="flex-comics">
                    {books.map((book) => (
                    // For each comic, give them id so they can be uniquely identified
                    <div key={book._id} className="index-flex-comic">
                        <p>
                        <a href="#"><img className="comicbook-cover comic-image" src={`images/${book.imageUrl || book.image}`} alt={book.title} /></a>
                        <br /><em>{book.title}</em><br />
                        by {book.author}<br />
                        {book.rating} stars<br />
                        <a className="index-details-link" href="#">Details</a>
                        </p>
                    </div>
                    ))}
                </div>

                {/* <div className="flex-comics">
                    <div className="index-flex-comic">
                        <p><a href="#"><img className="comicbook-cover comic-image" src="images/fun-home.jpg" alt="fun home"/></a>
                        <br/><em>Fun Home: A Family Tragicomic</em><br/>by Alison Bechdel<br/>5 stars<br/><a className="index-details-link" href="#">Details</a></p>
                    </div>

                    <div className="index-flex-comic">
                        <p><a href="#"><img className="comicbook-cover comic-image" src="images/watchmen.jpg" alt="watchmen"/></a>
                        <br/><em>Watchmen</em><br/>by Alan Moore<br/>5 stars<br/><a className="index-details-link" href="#">Details</a></p>
                    </div>

                    <div className="index-flex-comic">
                        <p><a href="#"><img className="comicbook-cover comic-image" src="images/hunter-x-hunter.jpg" alt="hunter x hunter"/></a>
                        <br/><em>Hunter X Hunter Vol. 1</em><br/>by Yoshihiro Togashi<br/>5 stars<br/><a className="index-details-link" href="#">Details</a></p>
                    </div>

                    <div className="index-flex-comic">
                        <p><a href="#"><img className="comicbook-cover comic-image" src="images/lumberjanes.jpg" alt="lumber janes"/></a>
                        <br/><em>Lumberjanes Vol. 1</em><br/>by Noelle Stevenson<br/>4 stars<br/><a className="index-details-link" href="#">Details</a></p>
                    </div>

                    <div className="index-flex-comic">
                        <p><a href="#"><img className="comicbook-cover comic-image" src="images/one-piece.jpg" alt="one piece"/></a>
                        <br/><em>One Piece, Vol. 1: Romance Dawn</em><br/>by Eiichiro Oda<br/>5 stars<br/><a className="index-details-link" href="#">Details</a></p>
                    </div>

                    <div className="index-flex-comic">
                        <p><a href="#"><img className="comicbook-cover comic-image" src="images/wake.jpg" alt="wake"/></a>
                        <br/><em>Wake: The Hidden History of Women-Led Slave Revolts</em><br/>by Rebecca Hall<br/>4 stars<br/><a className="index-details-link" href="#">Details</a></p>
                    </div>

                    <div className="index-flex-comic">
                        <p><a href="#"><img className="comicbook-cover comic-image" src="images/black-panther.jpg" alt="black panther"/></a>
                        <br/><em>Black Panther: A Nation Under Our Feet Book 1</em><br/>by Ta-Nehisi Coates<br/>3 stars<br/><a className="index-details-link" href="#">Details</a></p>
                    </div>

                    <div className="index-flex-comic">
                        <p><a href="#"><img className="comicbook-cover comic-image" src="images/the-walking-dead.jpg" alt="the walking dead"/></a>
                        <br/><em>The Walking Dead, Vol 1: Days Gone Bye</em><br/>by Robert Kirkman<br/>4 stars<br/><a className="index-details-link" href="#">Details</a></p>
                    </div>

                    <div className="index-flex-comic">
                        <p><a href="#"><img className="comicbook-cover comic-image" src="images/march.jpg" alt="march"/></a>
                        <br/><em>March: Book One</em><br/>by John Lewis<br/>5 stars<br/><a className="index-details-link" href="#">Details</a></p>
                    </div>

                    <div className="index-flex-comic">
                        <p><a href="#"><img className="comicbook-cover comic-image" src="images/batman.jpg" alt="batman"/></a>
                        <br/><em>Batman: The Dark Knight Returns</em><br/>by Frank Miller<br/>3 stars<br/><a className="index-details-link" href="#">Details</a></p>
                    </div>

                    <div className="index-flex-comic">
                        <p><a href="#"><img className="comicbook-cover comic-image" src="images/queer.jpg" alt="queer"/></a>
                        <br/><em>Queer: A Graphic History</em><br/>by Meg-John Barker<br/>4 stars<br/><a className="index-details-link" href="#">Details</a></p>
                    </div>

                    <div className="index-flex-comic">
                        <p><a href="#"><img className="comicbook-cover comic-image" src="images/parable-of-the-sower.jpg" alt="parable"/></a>
                        <br/><em>Parable of the Sower</em><br/>by Octavia E. Butler<br/>4 stars<br/><a className="index-details-link" href="#">Details</a></p>
                    </div>
                </div> */}

                <div className="center-button">
                    <button className="yellow-button">DISPLAY MORE</button>
                </div>
            </div>
        </main>
    </div>
    )
}

export default Home;