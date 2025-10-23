const LimitSelect = ({ limit, onLimitChange }) => {
    return ( 
        <>
        {/* Limiting the number to be displayed */}
    <div className="control items-center flex justify-end ">
        <label htmlFor="limit">Show: </label>
       <select value={limit} id="limit" onChange={(e) => onLimitChange(Number(e.target.value))}>
         <option value="5">5</option>
         <option value="10">10</option>
         <option value="15">15</option>
         <option value="20">20</option>
      </select>
    </div>
        </> 
         
    
    );
}
 
export default LimitSelect;