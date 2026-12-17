const normalize = (value) => String(value ?? "").toLowerCase()

export function searchBy(list, term, fields) {
  const needle = term.trim().toLowerCase()
  if (!needle) return list
  return list.filter((item) => fields.some((field) => normalize(item[field]).includes(needle)))
}

export function filterBy(list, field, value) {
  return value ? list.filter((item) => item[field] === value) : list
}

function compareValues(a, b) {
  if (typeof a === "number" && typeof b === "number") return a - b
  return String(a ?? "").localeCompare(String(b ?? ""), "hr", { sensitivity: "base", numeric: true })
}

export function sortBy(list, { column, direction }) {
  const factor = direction === "asc" ? 1 : -1
  return [...list].sort((a, b) => compareValues(a[column], b[column]) * factor)
}

export const nextSort = (sort, column) =>
  sort.column === column
    ? { column, direction: sort.direction === "asc" ? "desc" : "asc" }
    : { column, direction: "asc" }

export const pageCount = (total, perPage) => Math.max(1, Math.ceil(total / perPage))

export function paginate(list, page, perPage) {
  const start = (page - 1) * perPage
  return list.slice(start, start + perPage)
}