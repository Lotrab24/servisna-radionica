const ARROWS = { asc: "▲", desc: "▼" }
const ARIA_SORT = { asc: "ascending", desc: "descending" }

export default function SortableHeader({ column, label, sort, onSort }) {
  const active = sort.column === column

  return (
    <th scope="col" aria-sort={active ? ARIA_SORT[sort.direction] : "none"}>
      <button
        type="button"
        className="btn btn-link p-0 text-reset text-decoration-none fw-semibold"
        onClick={() => onSort(column)}
      >
        {label} <span aria-hidden="true">{active ? ARROWS[sort.direction] : ""}</span>
      </button>
    </th>
  )
}