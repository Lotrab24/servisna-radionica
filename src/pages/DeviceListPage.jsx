import { useCallback, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchDevices } from "../store/devicesSlice"
import { fetchClients } from "../store/clientsSlice"
import { selectDeviceRows, selectListError, selectListStatus } from "../store/selectors"
import DeviceTable from "../components/DeviceTable"
import LoadingState from "../components/LoadingState"
import ErrorMessage from "../components/ErrorMessage"
import EmptyState from "../components/EmptyState"

export default function DeviceListPage() {
  const dispatch = useDispatch()
  const rows = useSelector(selectDeviceRows)
  const status = useSelector(selectListStatus)
  const error = useSelector(selectListError)

  const load = useCallback(() => {
    dispatch(fetchDevices())
    dispatch(fetchClients())
  }, [dispatch])

  useEffect(() => {
    load()
  }, [load])

  return (
    <section>
      <h2 className="h4 mb-3">Uređaji</h2>

      {status === "idle" && <p className="text-muted">Popis još nije učitan.</p>}
      {status === "loading" && <LoadingState text="Učitavanje uređaja…" />}
      {status === "failed" && <ErrorMessage message={error} onRetry={load} />}
      {status === "succeeded" && rows.length === 0 && (
        <EmptyState>Još nema evidentiranih uređaja.</EmptyState>
      )}
      {status === "succeeded" && rows.length > 0 && <DeviceTable devices={rows} />}
    </section>
  )
}