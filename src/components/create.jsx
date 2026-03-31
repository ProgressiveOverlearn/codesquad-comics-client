function Create() {
    return (
        <div className="main-content">
            <main>
                <h1>CREATE NEW COMIC</h1>

                <form>
                    <div className="form-fields">
                        <label htmlFor="title">Title:</label>
                        <input type="text" id="title" name="title" placeholder="Title"/><br/><br/>
                    </div>

                    <div className="form-fields">
                        <label htmlFor="author">Author:</label>
                        <input type="text" id="author" name="author" placeholder="Author"/><br/><br/>
                    </div>

                    <div className="form-fields">
                        <label htmlFor="publisher" name="publisher">Publisher:</label>
                        <select htmlFor="publisher">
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
                        <input type="text" id="genre" name="genre" placeholder="Genre"/><br/><br/>
                    </div>

                    <div className="form-fields">
                        <label htmlFor="pages">Number of pages:</label>
                        <input type="number" id="pages" name="pages" placeholder="Number of pages"/><br/><br/>
                    </div>

                    <div className="form-fields">
                        <label htmlFor="rating">Rating:</label>
                        <input type="rating" id="rating" name="rating"/><br/><br/>
                    </div>

                    <div className="form-fields">
                        <label htmlFor="synopsis">Synopsis:</label>
                        <textarea id="synopsis" name="synopsis" placeholder="Synopsis"></textarea><br/><br/><br/>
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