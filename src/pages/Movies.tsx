import { useState } from 'react';
import { Play, Info, Plus, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { movieCategories, allMovies, Movie } from '@/data/movies';
import MovieDetails from '@/components/MovieDetails';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import MobileMenu from '@/components/MobileMenu';
import { useNavigate } from 'react-router-dom';

export default function Movies() {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [isPlaying, setIsPlaying] = useState(false);
  const [playingMovie, setPlayingMovie] = useState<Movie | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigate = useNavigate();

  const genres = ['all', 'action', 'comedy', 'drama', 'adventure', 'thriller', 'fantasy'];

  const filteredMovies = allMovies.filter((movie) => {
    const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGenre =
      selectedGenre === 'all' ||
      movie.genre.some((g) => g.toLowerCase() === selectedGenre.toLowerCase());
    return matchesSearch && matchesGenre;
  });

  const handlePlayMovie = (movie: Movie) => {
    setPlayingMovie(movie);
    setIsPlaying(true);
    setSelectedMovie(null);
  };

  const handleClosePlayer = () => {
    setIsPlaying(false);
    setPlayingMovie(null);
  };

  // Movie Player Component (real video)
  const MoviePlayer = ({ movie, onClose }: { movie: Movie; onClose: () => void }) => {
    const isYouTube = movie.trailer?.includes('youtube.com') || movie.trailer?.includes('youtu.be');

    return (
      <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-black/50 text-white hover:bg-black/70 rounded-full p-2 transition-colors"
        >
          ✕
        </button>

        <div className="w-full h-full flex items-center justify-center">
          {movie.videoUrl ? (
            <video
              src={movie.videoUrl}
              controls
              autoPlay
              className="w-full h-full object-contain bg-black"
            />
          ) : isYouTube && movie.trailer ? (
            <iframe
              src={movie.trailer.replace('watch?v=', 'embed/')}
              title={movie.title}
              allow="autoplay; fullscreen"
              className="w-full h-full"
            />
          ) : (
            <div className="text-center text-white">
              <h2 className="text-2xl font-bold mb-4">{movie.title}</h2>
              <p>No video available</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-black pt-20 px-4 md:px-16">
      <Header onSearch={(q) => setSearchQuery(q)} onMenuClick={() => setIsMobileMenuOpen(true)} />

      {/* Mobile Menu */}
      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />

      {/* Movie Player */}
      {isPlaying && playingMovie && <MoviePlayer movie={playingMovie} onClose={handleClosePlayer} />}

      <div className="mb-8">
        {/* Back Button */}
        <Button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 mb-6 bg-gray-800 text-white hover:bg-gray-700 rounded-lg px-4 py-2"
        >
          <ArrowLeft size={18} />
          Back
        </Button>

        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">Movies</h1>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <Input
            type="text"
            placeholder="Search movies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="max-w-md bg-gray-800 border-gray-700 text-white placeholder-gray-400"
          />

          <div className="flex flex-wrap gap-2">
            {genres.map((genre) => (
              <Button
                key={genre}
                onClick={() => setSelectedGenre(genre)}
                variant={selectedGenre === genre ? 'default' : 'outline'}
                className={`capitalize ${
                  selectedGenre === genre
                    ? 'bg-red-600 text-white hover:bg-red-700'
                    : 'border-gray-600 text-gray-300 hover:bg-gray-800'
                }`}
              >
                {genre}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Movies Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4 mb-12">
        {filteredMovies.map((movie) => (
          <div
            key={movie.id}
            className="group cursor-pointer transform transition-all duration-300 hover:scale-105"
          >
            <div className="relative overflow-hidden rounded-lg">
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-full h-[300px] md:h-[350px] object-cover"
              />

              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="flex space-x-2">
                  <Button
                    onClick={() => handlePlayMovie(movie)}
                    size="icon"
                    className="bg-white text-black hover:bg-gray-200 rounded-full"
                  >
                    <Play size={16} fill="currentColor" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="border-2 border-gray-400 text-white hover:border-white rounded-full"
                  >
                    <Plus size={16} />
                  </Button>
                  <Button
                    onClick={() => setSelectedMovie(movie)}
                    size="icon"
                    variant="ghost"
                    className="border-2 border-gray-400 text-white hover:border-white rounded-full"
                  >
                    <Info size={16} />
                  </Button>
                </div>
              </div>
            </div>

            <div className="mt-2">
              <h3 className="text-white font-semibold text-sm md:text-base line-clamp-2">
                {movie.title}
              </h3>
              <div className="flex items-center justify-between mt-1">
                <div className="flex items-center space-x-2">
                  <span className="text-red-500 text-sm">{movie.rating}/10</span>
                  <span className="text-gray-400 text-sm">{movie.year}</span>
                </div>
                <span className="text-gray-500 text-xs">{movie.duration}</span>
              </div>
              <div className="flex flex-wrap gap-1 mt-1">
                {movie.genre.slice(0, 2).map((genre) => (
                  <span
                    key={genre}
                    className="text-gray-400 text-xs bg-gray-800 px-2 py-1 rounded"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredMovies.length === 0 && (
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold text-white mb-4">No movies found</h2>
          <p className="text-gray-400">Try adjusting your search or filter criteria</p>
        </div>
      )}

      {selectedMovie && (
        <MovieDetails
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
          onPlay={handlePlayMovie}
        />
      )}

      <Footer />
    </div>
  );
}
