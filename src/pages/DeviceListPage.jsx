import { useCallback, useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchDevices } from "../store/devicesSlice"
import { fetchClients } from "../store/clientsSlice"
import { selectDeviceRows, selectListError, selectListStatus } from "../store/selectors"
import { DEVICE_SEARCH_FIELDS } from "../logic/devices"
import { DEVICE_TYPES } from "../logic/deviceTypes"
import { filterBy, nextSort, pageCount, paginate, searchBy, sortBy } from "../logic/listQuery"
import DeviceTable from "../components/DeviceTable"
import SearchInput from "../components/SearchInput"
import SelectField from "../components/SelectField"
import Pagination from "../components/Pagination"
import LoadingState from "../components/LoadingState"
import ErrorMessage from "../components/ErrorMessage"
import EmptyState from "../components/EmptyState"

const TYPE_OPTIONS = [
  { value: "", label: "Sve vrste" },
  ...Object.entries(DEVICE_TYPES).map(([value, label]) => ({ value, label })),
]

const PER_PAGE_OPTIONS = [10, 20, 50].map((count) => ({ value: String(count), label: String(count) }))

export default function DeviceListPage() {
  const dispatch = useDispatch()
  const rows = useSelector(selectDeviceRows)
  const status = useSelector(selectListStatus)
  const error = useSelector(selectListError)

  const [term, setTerm] = useState("")
  const [type, setType] = useState("")
  const [sort, setSort] = useState({ column: "brand", direction: "asc" })
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState(10)

  const load = useCallback(() => {
    dispatch(fetchDevices())
    dispatch(fetchClients())
  }, [dispatch])

  useEffect(() => {
    load()
  }, [load])

  const found = sortBy(filterBy(searchBy(rows, term, DEVICE_SEARCH_FIELDS), "type", type), sort)
  const pages = pageCount(found.length, perPage)
  const currentPage = Math.min(page, pages)
  const visible = paginate(found, currentPage, perPage)

  const changeTerm = (value) => {
    setTerm(value)
    setPage(1)
  }
  const changeType = (value) => {
    setType(value)
    setPage(1)
  }
  const changePerPage = (value) => {
    setPerPage(Number(value))
    setPage(1)
  }
  const changeSort = (column) => setSort((current) => nextSort(current, column))

  return (
    <section>
      <h2 className="h4 mb-3">Uređaji</h2>

      {status === "idle" && <p className="text-muted">Popis još nije učitan.</p>}
      {status === "loading" && <LoadingState text="Učitavanje uređaja…" />}
      {status === "failed" && <ErrorMessage message={error} onRetry={load} />}
      {status === "succeeded" && rows.length === 0 && (
        <EmptyState>Još nema evidentiranih uređaja.</EmptyState>
      )}

      {status === "succeeded" && rows.length > 0 && (
        <>
          <div className="row g-3 align-items-end mb-3">
            <div className="col-12 col-md-6">
              <SearchInput
                id="device-search"
                label="Pretraga"
                value={term}
                onChange={changeTerm}
                placeholder="Proizvođač, model, serijski broj ili klijent"
              />
            </div>
            <div className="col-6 col-md-3">
              <SelectField id="device-type" label="Vrsta" value={type} options={TYPE_OPTIONS} onChange={changeType} />
            </div>
            <div className="col-6 col-md-3">
              <SelectField
                id="per-page"
                label="Po stranici"
                value={String(perPage)}
                options={PER_PAGE_OPTIONS}
                onChange={changePerPage}
              />
            </div>
          </div>

          <p className="text-muted small" aria-live="polite">
            Pronađeno uređaja: {found.length}
          </p>

          {found.length === 0 ? (
            <EmptyState>Nijedan uređaj ne odgovara pretrazi.</EmptyState>
          ) : (
            <>
              <DeviceTable devices={visible} sort={sort} onSort={changeSort} />
              <Pagination page={currentPage} pages={pages} onChange={setPage} />
            </>
          )}
        </>
      )}
    </section>
  )
}