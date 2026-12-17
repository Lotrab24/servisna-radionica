export default function SearchInput({id, label, value, onChange, placeholder}){
    return(
        <div>
            <label htmlFor={id} className="form-label">{label}</label>
            <input
            id={id}
            type="search"
            className="form-control"
            value={value}
            placeholder={placeholder}
            onChange={(event) => onChange(event.target.value)}
            />
            
        </div>
    )
}