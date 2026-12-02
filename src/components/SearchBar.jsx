const Searchbar = ({value , onChange}) => {
  return (
    <>
    <input  className ="mt-10 border text-3xl" type="text" value={value} onChange={onChange}/>
    </>
  )
}

export default Searchbar;
