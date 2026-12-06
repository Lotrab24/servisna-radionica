export function toMessage(error) {
  if (error?.status === 0) return "Poslužitelj nije dostupan. Provjerite je li pokrenut."
  if (error?.status === 401) return "Prijava je istekla ili nije valjana. Prijavite se ponovno."
  if (error?.status >= 500) return "Na poslužitelju je došlo do pogreške. Pokušajte ponovno."
  return error?.message ?? "Došlo je do neočekivane pogreške."
}