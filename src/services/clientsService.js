import {request} from "./http"

export const getClients = () => request("/clients")