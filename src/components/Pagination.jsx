export default function Pagination({ page, pages, onChange }) {
  return (
    <nav aria-label="Stranice popisa" className="d-flex align-items-center gap-2">
      <button
        type="button"
        className="btn btn-outline-secondary btn-sm"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
      >
        Prethodna
      </button>
      <span>Stranica {page} od {pages}</span>
      <button
        type="button"
        className="btn btn-outline-secondary btn-sm"
        disabled={page >= pages}
        onClick={() => onChange(page + 1)}
      >
        Sljedeća
      </button>
    </nav>
  )
}