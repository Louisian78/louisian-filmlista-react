function SortButtons({ sortByTitle, sortByRating }) {
  return (
    <>
      <button
        type="button"
        className="btn btn-primary me-2 mb-3"
        onClick={sortByTitle}
      >
        Sortera alfabetiskt
      </button>

      <button
        type="button"
        className="btn btn-primary mb-3"
        onClick={sortByRating}
      >
        Sortera efter betyg
      </button>
    </>
  );
}

export default SortButtons;