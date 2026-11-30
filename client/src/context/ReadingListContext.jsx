import { createContext, useReducer, useEffect } from "react";

export const ReadingListContext = createContext();

// this function decides how the list changes for each action
function readingListReducer(state, action) {
  switch (action.type) {
    case "ADD_BOOK":
      // don't add the same book twice
      if (state.some((b) => b.id === action.payload.id)) return state;
      return [...state, action.payload];
    case "REMOVE_BOOK":
      return state.filter((b) => b.id !== action.payload);
    case "CLEAR_LIST":
      return [];
    default:
      return state;
  }
}

// read the saved list from localStorage (or start empty)
function loadList() {
  try {
    const saved = localStorage.getItem("readingList");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function ReadingListProvider({ children }) {
  const [readingList, dispatch] = useReducer(readingListReducer, [], loadList);

  // save to localStorage every time the list changes
  useEffect(() => {
    localStorage.setItem("readingList", JSON.stringify(readingList));
  }, [readingList]);

  return (
    <ReadingListContext.Provider value={{ readingList, dispatch }}>
      {children}
    </ReadingListContext.Provider>
  );
}