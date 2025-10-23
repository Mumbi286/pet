import { useState,useEffect } from "react"
import NavBar from "./component/NavBar"
import LimitSelect from "./component/LimitSelect"
import Filter from "./component/Filter"
import Form from "./component/Form"
// const API_URL = 'http://www.omdbapi.com/?i=tt3896198&apikey=7a6b29d7'

const App = () => {
  const [pets,setPets] = useState([])
   const [loading,setLoading] = useState(true)
    const [error,setError] = useState(null)
    const [limit,setLimit] = useState(10)
    const [filter,setFilter] = useState('')
    const [data, setData] = useState([])
    // const [form, setForm] = useState([])
  


// Fetching the data from the db.json
    useEffect(()=> {
      const fetchPets = async () => {
        try {
          const res = await fetch (`http://localhost:8000/pets?_limit=${limit}`)
          if(!res.ok) throw new Error ('Failed to fetch data')
            const data = await res.json()
          // console.log(data)
          setPets(data)
        }catch (err) {
          setError (err.message)
        }finally {
          setLoading(false)
        }
      }
      fetchPets()
    }, [limit])

    const filterPets = pets.filter((pet) => {
      return(
        pet.name.toLowerCase().includes(filter.toLowerCase())
      )
    })
  
  //   // fetching using API
  //   useEffect(()=>{
  //   fetch(API_URL)
  //   .then((res) => {
  //     if (!res.ok) throw new Error ('Failed to fetch data')
  //       return res.json()
  //   })
  //   .then((data) => {
  //     console.log(data)
  //     setPets(data)
  //     setLoading(false)
  //   })
  //   .catch((err) => {
  //     setError(err.message)
  //     setLoading(false)
  //   })
  // }, [])
  


  return ( 
    <>
    <NavBar />
    <div>
      <h1 className="text-3xl mb-2 p-4 font-medium">Find Your New Best Friend </h1>
    </div>
  


    {/* If there is an error */}
    {loading && <p>Loading ...</p>}
    {error && <div className="error">X {error}</div> }

   <div className="top-controls">
    <Filter filter={filter} onFilterChange={setFilter}/>
    <LimitSelect  limit={limit} onLimitChange={setLimit} />

  </div>
    
   



    {/* Displaying the pets */}
    <div className="grid grid-cols-1 sm:grid-col-2 md:grid-cols-3 gap-6 ">
      {filterPets.length > 0 ? filterPets.map((pet) => (
        <div key={pet.id} className="bg-white rounded-lg shadow p-4 flex flex-col">
          <img src={pet.image} alt={pet.name} className="h-40 object-cover rounded mb-4" />
          <h2 className="text-xl font-semi-bold">{pet.name}</h2>
          <p className="text-gray-500 text-sm mb-2">{pet.description}</p>
          <button className="bg-black text-white px-4 py-2 rounded-2xl hover:bg-gray-800 transition">
            Adopt Me
          </button>

        </div>
      )): (<p>No match Found</p>)}
    </div>

    <Form data={data} setData={setData}/>




   
    </>
    
   );
}
 
export default App;