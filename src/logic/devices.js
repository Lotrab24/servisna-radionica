
export function withClientsNames(devices,clients){
    const names = new Map(clients.map((client) => [client.id, client.name]));
    return devices.map((device)=>({
        ...device,
        clientName: names.get(device.clientId)??"-"
    }));
}
//ova funkcija ce mi samo zapravo dodati jos jedno polje
// u kopirani objekt - samo vrace device + ime klijenta
