import { useState } from "react";

const BookShelf = () => {
  const [books, setBooks] = useState([
  { title: 'Fourth Wing', author: 'Rebecca Yarros' },
  { title: 'The Lion, the Witch and the Wardrobe', author: 'C.S. Lewis' },
]);


//   console.log(books)
  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
  });

  const handleInputChange = (event) => {
    console.log("handle function is working..");
    setNewBook({ ...newBook, [event.target.name]: event.target.value });
    console.log(newBook);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setBooks([ ...books , newBook]);
    setNewBook({
      title: "",
      author: "",
    });
    console.log("submitted")
  };

  return (
    <>
      <div className="bookshelfDiv">
        <div className="formDiv">
          <h3>Add a Book</h3>
          {/* Form will go here */}
          <form onSubmit={handleSubmit}>
            <label>Title:</label>
            <br />
            <input
              name="title"
              value={newBook.title}
              onChange={handleInputChange}
            ></input>
            <br />
            <label>Author:</label>
            <br />
            <input
              name="author"
              value={newBook.author}
              onChange={handleInputChange}
            ></input>
            <br />

            <button type="submit">Add Book</button>
          </form>
        </div>
        <div className="bookCardsDiv">
          {/* style={{  list-style-type: none }} */}
          <ul >
            {books.map((book, index) => (
              <li key={index}>
                <div className="bookCard">
                  <h3>{book.title}</h3>
                  <p>{book.author}</p>
                </div>
              </li>
            ))}
          </ul>

          {/* Book cards will display here */}
        </div>
      </div>
    </>
  );
};

export default BookShelf;
