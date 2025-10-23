import { useState,useEffect } from "react"
import NavBar from "./component/NavBar"
// const API_URL = 'http://www.omdbapi.com/?i=tt3896198&apikey=7a6b29d7'

const App = () => {
  const [pets,setPets] = useState([])
   const [loading,setLoading] = useState(true)
    const [error,setError] = useState(null)
    const [isOpen, setIsOpen] = useState(false)


// Fetching the data from the db.json
    useEffect(()=> {
      const fetchPets = async () => {
        try {
          const res = await fetch ('http://localhost:8000/pets')
          if(!res.ok) throw new Error ('Failed to fetch data')
            const data = await res.json()
          console.log(data)
          setPets(data)
        }catch (err) {
          setError (err.message)
        }finally {
          setLoading(false)
        }
      }
      fetchPets()
    }, [])
  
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
    {/* Navigation bar
    < nav className="sticky flex top-0 bg-gradient-to-r from-yellow-200 to-yellow-500 p-2">
    <div className="flex items-center p-2 gap-2">
     <FaPaw size={24} color="black" />
      <h1 className="text-3xl font-bold">
       Paw <span className="text-sky-500">Adoption</span> </h1>
    </div>

        <div className="flex flex-1 items-center justify-end">
             <div className="relative flex h-full items-center p-4 cursor-pointer hover hover:bg-white/20 transition-colors ease-in-out ">
             <span>Home</span>
             </div>
              <div className="relative flex h-full items-center p-4 cursor-pointer hover hover:bg-white/20 transition-colors ease-in-out">
             <span>Adopt</span>
             </div>
              <div className="relative flex h-full items-center p-4 cursor-pointer hover hover:bg-white/20 transition-colors ease-in-out">
             <span>Give Up a pet</span>
             </div>
              <div className="relative flex h-full items-center cursor-pointer hover hover:bg-white/20 transition-colors ease-in-out">
             <button className="bg-black text-zinc-100 p-4 rounded-2xl">Login</button>
             </div>
       </div>
    </nav> */}

    {/*   */}


    {/* If there is an error */}
    {loading && <p>Loading ...</p>}
    {error && <div className="error">X {error}</div> }
    <div className="grid grid-cols-1 sm:grid-col-2 md:grid-cols-3 gap-6">
      {pets.map((pet) => (
        <div key={pet.id} className="bg-white rounded-lg shadow p-4 flex flex-col">
          <img src={pet.image} alt={pet.name} className="h-40 object-cover rounded mb-4" />
          <h2 className="text-xl font-semi-bold">{pet.name}</h2>
          <p className="text-gray-500 text-sm mb-2">{pet.description}</p>

        </div>
      ))}
    </div>

    {/* Hero section */}




   
    </>
    
   );
}
 
export default App;