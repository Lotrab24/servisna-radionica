export function combineStatus(...statuses){
    if(statuses.includes("failed")) return "failed"
    if(statuses.includes("loading")) return "loading"
    if(statuses.every((status)=> status === "succeeded")) return "succeeded"
    return "idle"
}