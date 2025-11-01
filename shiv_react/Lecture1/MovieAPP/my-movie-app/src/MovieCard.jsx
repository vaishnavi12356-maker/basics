import React from 'react'

const MovieCard = ({ movie: { Title, Year, Type, Poster,Language,imdbRating } }) => {
  return (
    <div className='movie-card'>
      {/* Movie Poster */}
      <img 
        src={Poster} 
        alt={Title} 
        onError={(e)=>{
            e.target.onerror = null;
            e.target.src = "/no-movie.png"
        }}
      />
      
      {/* Optional: Movie info */}
      <div className='mt-4'>
        <h3>{Title}</h3>
        <div className='content'>
            <div className='rating'>
                    <img src="star.svg" alt="Star Icon" />
                    <p>{imdbRating ? imdbRating: 'N/A'}</p>
            </div>
            <span>•</span>
            <p className='lang'>{Language}</p>
            <span>•</span>
            <p className='year'>{Year ? Year : 'N/A'}</p>
        </div>
      </div>
     
    </div>
  )
}

export default MovieCard
