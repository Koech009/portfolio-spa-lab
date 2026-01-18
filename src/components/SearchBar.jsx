function SearchBar({ setSearchTerm }) {
  return (
    <input
      type="text"
      placeholder="Search Projects"
      onChange={(e) => setSearchTerm(e.target.value)}
      className="search"
    />
  );
}

export default SearchBar;
