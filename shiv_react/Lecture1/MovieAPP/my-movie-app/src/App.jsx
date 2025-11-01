// // import { useEffect, useState } from 'react'
// // import reactLogo from './assets/react.svg'
// // import viteLogo from '/vite.svg'

// // import './App.css'
// // //when state changes react renders component reflect new data on screen without browser reload
// // //useEffect == let you do things outside of displaying stuff on screen,fetching data,clean up data
// // const Card = ({name})=>{
// //   const [hasLiked, setHasLiked] = useState(false);
// //   const [count,setCount] = useState(0);
// //   useEffect(() => {
// //     console.log(`${name} has been liked: ${hasLiked}`);

// //   },[hasLiked])
// //    return(
// //      <div className='card' onClick={()=>setCount(count+1)}>
// //       <h2>{name}<br/>{count || null}</h2>
// //       <button onClick={()=>setHasLiked(!hasLiked)} >
// //         {hasLiked ? "❤️":"🤍"}
// //       </button>
// //     </div>
// //    )
// // }
// // const App = () => {
// //   return (
// //     <div className='container'>
// //       <Card name= "The Lion King"/>
// //       <Card name="Wednesday"/>
// //       <Card name="Joker"/>
// //     </div>
// //   )
// // }

// // export default App

// // //⚡ Key idea:

// // //Development = extra fake mount/unmount cycle at the beginning (for safety checks).

// // //Production = only real mount/unmount when your code tells React to.
// // //👉 useEffect is how you tell React:
// // // “After rendering, please do this extra work (and clean it up later if needed).”
// // // 🔹 Key things about useEffect

// // // It runs after render (not during render).

// // // Dependencies matter (the array you pass at the end):

// // // [] → run once (on mount/unmount).

// // // [count] → run whenever count changes.

// // // No array → run after every render.
// // // useEffect is a React Hook that lets you run some code after your component renders.

// // // Think of it like:
// // // 👉 “When this component shows up or updates, do something on the side.”

// // // That “something” is called a side effect.

// import React, { useEffect, useState } from "react";
// import Search from "./components/Search";
// import Spinner from "./components/Spinner";
// import MovieCard from "./MovieCard";
// const API_BASE_URL = "http://www.omdbapi.com";
// const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

// const API_OPTIONS = {
//   method: "GET",
// };
// const App = () => {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [errorMessage, setErrorMessage] = useState("");
//   //to store all fetched movie to list
//   const [movieList, setMovieList] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);

//   const fetchMovies = async () => {

//     setIsLoading(true);
//     setErrorMessage('');
//     try {
//       const endpoint = `${API_BASE_URL}/?s=Avengers&apikey=${API_KEY}`;
//       const response = await fetch(endpoint, API_OPTIONS);
//       // alert(response);
//       if (!response) {
//         throw new Error("Failed to fetch movies.");
//       }
//       const data = await response.json();
//       if (data.Response === "False") {
//         setErrorMessage(data.Error || "Failed to fetch movies.");
//         setMovieList([]); //no movies to store
//         return;
//       }
//       setMovieList(data.Search || []);
//     } catch (error) {
//       console.error(`Error fetching movies: ${error}`);
//       setErrorMessage("Error fetching.Please try again later");
//     }finally{
//       setIsLoading(false);//wheter we successed or fail we have to stoploading
//     }
//   };
//   useEffect(() => {
//     fetchMovies();
//   }, []);
//   return (
//     <main>
//       <div className="pattern">
//         <div className="wrapper">
//           <header>
//             <img src="../hero.png" alt="" />
//             <h1>
//               Find <span className="text-gradient">Movies</span> You'll Enjoy
//               Without the Hassle
//             </h1>
//             <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
//           </header>
//           <section className="all-movies">
//             <h2 className="mt-[20px]">All Movies</h2>
//             {/* {errorMessage && <p className="text-red-500">{errorMessage}</p>} */}
//             {isLoading ? (<Spinner/>) : errorMessage ? (<p className="text-red-500">{errorMessage}</p>):(<ul>{movieList.map((movie)=>(<MovieCard key={movie.imdbID} movie={movie}/>))}</ul>)}
//           </section>
//         </div>
//       </div>
//     </main>
//   );
// };

// export default App;
import React, { useDebugValue, useEffect, useState } from "react";
import Search from "./components/Search";
import Spinner from "./components/Spinner";
import MovieCard from "./MovieCard";
import {useDebounce} from 'react-use'

const API_BASE_URL = "http://www.omdbapi.com";
const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

const API_OPTIONS = {
  method: "GET",
};

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [movieList, setMovieList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [debounceSearchTerm,setDebounceSearchTerm] = useState('')//using debounce for waiting the user to write some words for particular period to prevent the api call for evry letter typing of the word

  //optimisation of the search
  useDebounce(()=>setDebounceSearchTerm(searchTerm),500,[searchTerm])

  const fetchMovies = async (query = "",page = 1) => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      // Step 1: Search for movies (static "Avengers" for now)
      const endpoint = query ? `${API_BASE_URL}/?s=${encodeURIComponent(query)}&page=${page}&apikey=${API_KEY}`:`${API_BASE_URL}/?s=Avengers&page=${page}&apikey=${API_KEY}`;
      const response = await fetch(endpoint, API_OPTIONS);

      if (!response.ok) {
        throw new Error("Failed to fetch movies.");
      }

      const data = await response.json();

      if (data.Response === "False") {
        setErrorMessage(data.Error || "Failed to fetch movies.");
        setMovieList([]);
        return;
      }

      // Step 2: For each movie, fetch details (to get imdbRating, Language, etc.)
      const detailedMovies = [];
      for (const movie of data.Search) {
        const detailEndpoint = `${API_BASE_URL}/?i=${movie.imdbID}&apikey=${API_KEY}`;
        const res = await fetch(detailEndpoint);
        const detailData = await res.json();
        detailedMovies.push(detailData);
      }

      setMovieList(detailedMovies);
    
    } catch (error) {
      console.error(`Error fetching movies: ${error}`);
      setErrorMessage("Error fetching. Please try again later");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies(debounceSearchTerm);
  }, [debounceSearchTerm]);

  return (
    <main>
      <div className="pattern">
        <div className="wrapper">
          <header>
            <img src="../hero.png" alt="" />
            <h1>
              Find <span className="text-gradient">Movies</span> You'll Enjoy
              Without the Hassle
            </h1>
            <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
          </header>

          <section className="all-movies">
            <h2 className="mt-[20px]">All Movies</h2>

            {isLoading ? (
              <Spinner />
            ) : errorMessage ? (
              <p className="text-red-500">{errorMessage}</p>
            ) : (
              <ul>
                {movieList.map((movie) => (
                  <MovieCard key={movie.imdbID} movie={movie} />
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </main>
  );
};

export default App;
