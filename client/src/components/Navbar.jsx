import { useContext } from "react";
import { Link } from "react-router-dom";
import { ReadingListContext } from "../context/ReadingListContext.jsx";

function Navbar() {
  // read the list straight from context
  const { readingList } = useContext(ReadingListContext);

  return (
    <nav className="flex gap-4 p-4 border-b">
      <Link to="/" className="font-bold">Library</Link>
      <Link to="/reading-list">Reading List ({readingList.length})</Link>
      <Link to="/book-space">Book a Space</Link>
      <Link to="/login">Login</Link>
    </nav>
  );
}

export default Navbar;