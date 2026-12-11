export const DEVICE_TYPES = {
    laptop:"Prijenosno racunalo",
    phone: "Mobitel",
    tablet:"Tablet",
    desktop:"Stolno računalo",
    console:"Igraća konzola",
}

export const typeLabel = (type) => DEVICE_TYPES[type] ?? type