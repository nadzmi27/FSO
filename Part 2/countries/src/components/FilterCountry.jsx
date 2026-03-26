const FilterCountry = ({ filterCountry, handleFilterCountry }) => {
    return (
        <>
            find country <input value={filterCountry} onChange={handleFilterCountry} />
        </>
    )
}

export default FilterCountry
