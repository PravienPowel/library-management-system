import { useContext } from "react";
import { Link } from "react-router-dom";
import { ReadingListContext } from "../context/ReadingListContext.jsx";

function ReadingListPage() {
  const { readingList, dispatch } = useContext(ReadingListContext);

  if (readingList.length === 0) {
    return <p className="p-4">Your reading list is empty.</p>;
  }

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">My Reading List</h1>

      {readingList.map((b) => (
        <div key={b.id} className="border rounded p-4 mb-2 flex justify-between">
          <Link to={`/books/${b.id}`}>
            <p className="font-bold">{b.title}</p>
            <p className="text-gray-600">by {b.author}</p>
          </Link>
          <button
            className="text-red-600"
            onClick={() => dispatch({ type: "REMOVE_BOOK", payload: b.id })}
          >
            Remove
          </button>
        </div>
      ))}

      <button
        className="mt-4 border rounded px-4 py-2"
        onClick={() => dispatch({ type: "CLEAR_LIST" })}
      >
        Clear list
      </button>
    </div>
  );
}

export default ReadingListPage;