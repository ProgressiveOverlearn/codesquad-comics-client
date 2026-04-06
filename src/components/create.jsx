function Create() {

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

    return (
        <div className="main-content">
            <main>
                <h1>CREATE NEW COMIC</h1>

                <form onSubmit={handleFormSubmit}>
                    <div className="form-fields">
                        <label htmlFor="title">Title:</label>
                        <input type="text" id="title" name="title" placeholder="Title" required/><br/><br/>
                    </div>

                    <div className="form-fields">
                        <label htmlFor="author">Author:</label>
                        <input type="text" id="author" name="author" placeholder="Author" required/><br/><br/>
                    </div>

                    <div className="form-fields">
                        <label htmlFor="publisher" name="publisher">Publisher:</label>
                        <select name="publisher" id="publisher" required defaultValue="">
                            <option value="" selected disabled>Select</option>
                            <option value="boom box">BOOM! Box</option>
                            <option value="dc comics">DC Comics</option>
                            <option value="harry abrams">Harry N. Abrams</option>
                            <option value="icon books">Icon Books</option>
                            <option value="image comics">Image Comics</option>
                            <option value="marvel">Marvel</option>
                            <option value="simon schuster">Simon & Schuster</option>
                            <option value="top shelf">Top Shelf Productions</option>
                            <option value="viz media">VIZ Media LLC</option>
                        </select><br/><br/>
                    </div>

                    <div className="form-fields">
                        <label htmlFor="genre">Genre:</label>
                        <input type="text" id="genre" name="genre" placeholder="Genre" required/><br/><br/>
                    </div>

                    <div className="form-fields">
                        <label htmlFor="pages">Number of pages:</label>
                        <input type="number" id="pages" name="pages" placeholder="Number of pages" required/><br/><br/>
                    </div>

                    <div className="form-fields">
                        <label htmlFor="rating">Rating:</label>
                        <input type="number" id="rating" name="rating" required/><br/><br/>
                    </div>

                    <div className="form-fields">
                        <label htmlFor="synopsis">Synopsis:</label>
                        <textarea id="synopsis" name="synopsis" placeholder="Synopsis" required></textarea><br/><br/><br/>
                    </div>
                    <br/>
                    <div className="center-button"></div>
                    <button className="yellow-button" type="submit">Submit</button>
                </form>
            </main>
        </div>
    )
}

export default Create;