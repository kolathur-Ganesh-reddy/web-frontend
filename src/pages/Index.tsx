import { useState } from 'react';
import { X } from 'lucide-react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import MovieRow from '@/components/MovieRow';
import MovieDetails from '@/components/MovieDetails';
import SearchResults from '@/components/SearchResults';
import MobileMenu from '@/components/MobileMenu';
import { featuredMovie, movieCategories, allMovies, Movie } from '@/data/movies';

export default function Index() {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Movie[]>([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playingMovie, setPlayingMovie] = useState<Movie | null>(null);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      const results = allMovies.filter(movie =>
        movie.title.toLowerCase().includes(query.toLowerCase()) ||
        movie.genre.some(g => g.toLowerCase().includes(query.toLowerCase()))
      );
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  };

  const handleMovieClick = (movie: Movie) => {
    setSelectedMovie(movie);
  };

  const handlePlayMovie = (movie: Movie) => {
    setPlayingMovie(movie);
    setIsPlaying(true);
    setSelectedMovie(null);
  };

  const handleClosePlayer = () => {
    setIsPlaying(false);
    setPlayingMovie(null);
  };

  // 🎬 Movie Player Component
  const MoviePlayer = ({ movie, onClose }: { movie: Movie; onClose: () => void }) => {
    const getYoutubeEmbedUrl = (url: string) => {
      const videoId = url.split("v=")[1]?.split("&")[0];
      return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
    };

    return (
      <div className="fixed inset-0 z-50 bg-black">
        <div className="relative w-full h-full flex items-center justify-center">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 bg-black/50 text-white hover:bg-black/70 rounded-full p-2 transition-colors"
          >
            <X size={24} />
          </button>

          {/* Video */}
          <div className="w-full h-full flex items-center justify-center">
            {movie.videoUrl ? (
              <video
                src={movie.videoUrl}
                controls
                autoPlay
                className="w-full h-full object-contain bg-black"
              />
            ) : movie.trailer ? (
              <iframe
                src={getYoutubeEmbedUrl(movie.trailer)}
                className="w-full h-full"
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            ) : (
              <p className="text-white text-xl">No video available</p>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-black">
      <Header 
        onSearch={handleSearch}
        onMenuClick={() => setIsMobileMenuOpen(true)}
      />
      
      <MobileMenu 
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      {isPlaying && playingMovie && (
        <MoviePlayer movie={playingMovie} onClose={handleClosePlayer} />
      )}

      {searchQuery && searchResults.length >= 0 ? (
        <SearchResults
          movies={searchResults}
          query={searchQuery}
          onMovieClick={handleMovieClick}
          onPlayMovie={handlePlayMovie}
        />
      ) : (
        <>
          <HeroSection 
            movie={featuredMovie}
            onWatchNow={handlePlayMovie}
            onMoreInfo={handleMovieClick}
          />
          
          <div className="relative z-10 -mt-32 bg-gradient-to-t from-black via-black/90 to-transparent pt-32">
            <MovieRow
              title="Trending Now"
              movies={movieCategories.trending}
              onMovieClick={handleMovieClick}
              onPlayMovie={handlePlayMovie}
            />
            
            <MovieRow
              title="Action Movies"
              movies={movieCategories.action}
              onMovieClick={handleMovieClick}
              onPlayMovie={handlePlayMovie}
            />
            
            <MovieRow
              title="Comedy Movies"
              movies={movieCategories.comedy}
              onMovieClick={handleMovieClick}
              onPlayMovie={handlePlayMovie}
            />
            
            <MovieRow
              title="Drama Movies"
              movies={movieCategories.drama}
              onMovieClick={handleMovieClick}
              onPlayMovie={handlePlayMovie}
            />
          </div>
        </>
      )}

      {selectedMovie && (
        <MovieDetails
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
          onPlay={handlePlayMovie}
        />
      )}
      
      <footer className="bg-gray-900 text-gray-400 py-12 px-4 md:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-red-600 text-2xl font-bold mb-4">J Movie</h3>
              <p className="text-sm">
                Your ultimate destination for streaming movies and TV shows.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Navigation</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#movies" className="hover:text-white transition-colors">Movies</a></li>
                <li><a href="#tv-shows" className="hover:text-white transition-colors">TV Shows</a></li>
                <li><a href="#my-list" className="hover:text-white transition-colors">My List</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Genres</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#action" className="hover:text-white transition-colors">Action</a></li>
                <li><a href="#comedy" className="hover:text-white transition-colors">Comedy</a></li>
                <li><a href="#drama" className="hover:text-white transition-colors">Drama</a></li>
                <li><a href="#thriller" className="hover:text-white transition-colors">Thriller</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#help" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#terms" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
            <p>&copy; 2024 J Movie. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
