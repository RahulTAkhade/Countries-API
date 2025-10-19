
const SelectMenu = ({setRegion}) => {
  return (
    <select className="filter-by-region" onChange={(e) => setRegion(e.target.value)}>
        <option hidden={true} >Filter by Region</option>
        <option value="">All Regions</option>
        <option value="Africa">Africa</option>
        <option value="America">America</option>
        <option value="Asia">Asia</option>
        <option value="Europe">Europe</option>
        <option value="Oceania">Oceania</option>
    </select>
  )
}

export default SelectMenu