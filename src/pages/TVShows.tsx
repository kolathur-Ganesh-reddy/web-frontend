import { useState } from 'react';
import { Play, Info, Plus, Calendar, Tv, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { tvShowCategories, allTVShows, TVShow } from '@/data/tvShows';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import MobileMenu from '@/components/MobileMenu';
import { useNavigate } from 'react-router-dom';

interface TVShowDetailsProps {
  show: TVShow;
  onClose: () => void;
  onPlay: (show: TVShow) => void;
}

function TVShowDetails({ show, onClose, onPlay }: TVShowDetailsProps) {
  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm">
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="bg-gray-900 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-auto">
          <div className="relative">
            <img
              src={show.backdrop}
              alt={show.title}
              className="w-full h-[400px] object-cover rounded-t-lg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent rounded-t-lg" />
            
            <Button
              onClick={onClose}
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 bg-black/50 text-white hover:bg-black/70 rounded-full"
            >
              ✕
            </Button>
            
            <div className="absolute bottom-6 left-6 right-6">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                {show.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <span className="bg-red-600 text-white px-3 py-1 rounded text-sm font-semibold">
                  {show.rating}/10 IMDb
                </span>
                <span className="text-white">{show.year}</span>
                <span className="text-white">{show.seasons} Season{show.seasons > 1 ? 's' : ''}</span>
                <span className="text-white">{show.episodes} Episodes</span>
                <span className={`px-2 py-1 text-sm rounded ${
                  show.status === 'Ongoing' ? 'bg-green-600 text-white' :
                  show.status === 'Completed' ? 'bg-blue-600 text-white' :
                  'bg-yellow-600 text-white'
                }`}>
                  {show.status}
                </span>
              </div>
              
              <div className="flex flex-wrap gap-4 mb-6">
                <Button 
                  onClick={() => onPlay(show)}
                  className="bg-white text-black hover:bg-gray-200 px-8 py-3 text-lg font-semibold flex items-center gap-2"
                >
                  <Play size={20} fill="currentColor" />
                  Play S1 E1
                </Button>
                
                <Button 
                  variant="secondary"
                  className="bg-gray-600/70 text-white hover:bg-gray-600 px-6 py-3 flex items-center gap-2"
                >
                  <Plus size={20} />
                  My List
                </Button>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-2">
                <p className="text-gray-200 text-lg leading-relaxed mb-6">
                  {show.description}
                </p>
                
                <div className="mb-4">
                  <h3 className="text-white font-semibold mb-2">Genres:</h3>
                  <div className="flex flex-wrap gap-2">
                    {show.genre.map((genre) => (
                      <span 
                        key={genre}
                        className="bg-gray-700 text-gray-200 px-3 py-1 rounded-full text-sm"
                      >
                        {genre}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div>
                <div className="bg-gray-800 rounded-lg p-4">
                  <h3 className="text-white font-semibold mb-3">Show Info</h3>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-gray-400">First Aired:</span>
                      <span className="text-white ml-2">{show.year}</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Seasons:</span>
                      <span className="text-white ml-2">{show.seasons}</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Episodes:</span>
                      <span className="text-white ml-2">{show.episodes}</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Rating:</span>
                      <span className="text-white ml-2">{show.rating}/10</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Status:</span>
                      <span className="text-white ml-2">{show.status}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TVShows() {
  const [selectedShow, setSelectedShow] = useState<TVShow | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [isPlaying, setIsPlaying] = useState(false);
  const [playingShow, setPlayingShow] = useState<TVShow | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navigate = useNavigate();

  const genres = ['all', 'drama', 'comedy', 'action', 'crime', 'fantasy', 'horror', 'thriller'];
  const statuses = ['all', 'ongoing', 'completed', 'upcoming'];

  const filteredShows = allTVShows.filter(show => {
    const matchesSearch = show.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGenre = selectedGenre === 'all' || 
      show.genre.some(g => g.toLowerCase() === selectedGenre.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || 
      show.status.toLowerCase() === selectedStatus.toLowerCase();
    return matchesSearch && matchesGenre && matchesStatus;
  });

  const handlePlayShow = (show: TVShow) => {
    setPlayingShow(show);
    setIsPlaying(true);
    setSelectedShow(null);
  };

  const handleClosePlayer = () => {
    setIsPlaying(false);
    setPlayingShow(null);
  };

  // TV Show Player Component
  const TVShowPlayer = ({ show, onClose }: { show: TVShow; onClose: () => void }) => (
    <div className="fixed inset-0 z-50 bg-black">
      <div className="relative w-full h-full">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-black/50 text-white hover:bg-black/70 rounded-full p-2 transition-colors"
        >
          ✕
        </button>
        {show.videoUrl ? (
        <video
          src={show.videoUrl}
          controls
          autoPlay
          className="w-full h-full object-contain bg-black"
        />
      ) : (
        <div className="text-center text-white">
          <Tv size={48} className="mx-auto mb-4" />
          <p>No video available for this show.</p>
        </div>
      )}
    
  
        
        <div className="flex items-center justify-center w-full h-full bg-black">
          <div className="text-center">
            <div className="w-32 h-32 bg-red-600 rounded-full flex items-center justify-center mb-6 mx-auto">
              <Tv size={48} className="text-white" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">Now Playing</h2>
            <h3 className="text-xl text-gray-300 mb-2">{show.title}</h3>
            <p className="text-gray-400 mb-2">Season 1, Episode 1</p>
            <p className="text-gray-400">
              In a real streaming service, the TV show would play here
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-black pt-20 px-4 md:px-16">
       {/* Header + Mobile Menu */}
      <Header 
        onSearch={setSearchQuery}
        onMenuClick={() => setIsMobileMenuOpen(true)}
      />
      <MobileMenu 
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
      {isPlaying && playingShow && (
        <TVShowPlayer show={playingShow} onClose={handleClosePlayer} />
      )}

      <div className="mb-8">
        {/* Back Button */}
          <Button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 mb-6 bg-gray-800 text-white hover:bg-gray-700 rounded-lg px-4 py-2"
          >
            <ArrowLeft size={18} />
            Back
          </Button>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">TV Shows</h1>
        
        {/* Filters */}
        <div className="flex flex-col gap-4 mb-8">
          <Input
            type="text"
            placeholder="Search TV shows..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="max-w-md bg-gray-800 border-gray-700 text-white placeholder-gray-400"
          />
          
          <div className="flex flex-wrap gap-4">
            <div className="flex flex-wrap gap-2">
              <span className="text-gray-400 text-sm font-semibold py-2">Genres:</span>
              {genres.map(genre => (
                <Button
                  key={genre}
                  onClick={() => setSelectedGenre(genre)}
                  variant={selectedGenre === genre ? "default" : "outline"}
                  size="sm"
                  className={`capitalize ${
                    selectedGenre === genre 
                      ? "bg-red-600 text-white hover:bg-red-700" 
                      : "border-gray-600 text-gray-300 hover:bg-gray-800"
                  }`}
                >
                  {genre}
                </Button>
              ))}
            </div>
            
            <div className="flex flex-wrap gap-2">
              <span className="text-gray-400 text-sm font-semibold py-2">Status:</span>
              {statuses.map(status => (
                <Button
                  key={status}
                  onClick={() => setSelectedStatus(status)}
                  variant={selectedStatus === status ? "default" : "outline"}
                  size="sm"
                  className={`capitalize ${
                    selectedStatus === status 
                      ? "bg-red-600 text-white hover:bg-red-700" 
                      : "border-gray-600 text-gray-300 hover:bg-gray-800"
                  }`}
                >
                  {status}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* TV Shows Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4 mb-12">
        {filteredShows.map((show) => (
          <div 
            key={show.id}
            className="group cursor-pointer transform transition-all duration-300 hover:scale-105"
          >
            <div className="relative overflow-hidden rounded-lg">
              <img
                src={show.poster}
                alt={show.title}
                className="w-full h-[300px] md:h-[350px] object-cover"
              />
              
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="flex space-x-2">
                  <Button
                    onClick={() => handlePlayShow(show)}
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
                    onClick={() => setSelectedShow(show)}
                    size="icon"
                    variant="ghost"
                    className="border-2 border-gray-400 text-white hover:border-white rounded-full"
                  >
                    <Info size={16} />
                  </Button>
                </div>
              </div>
              
              <div className="absolute top-2 right-2">
                <span className={`px-2 py-1 text-xs rounded ${
                  show.status === 'Ongoing' ? 'bg-green-600 text-white' :
                  show.status === 'Completed' ? 'bg-blue-600 text-white' :
                  'bg-yellow-600 text-white'
                }`}>
                  {show.status}
                </span>
              </div>
            </div>
            
            <div className="mt-2">
              <h3 className="text-white font-semibold text-sm md:text-base line-clamp-2">
                {show.title}
              </h3>
              <div className="flex items-center justify-between mt-1">
                <div className="flex items-center space-x-2">
                  <span className="text-red-500 text-sm">{show.rating}/10</span>
                  <span className="text-gray-400 text-sm">{show.year}</span>
                </div>
                <div className="flex items-center space-x-1 text-gray-500 text-xs">
                  <Calendar size={12} />
                  <span>{show.seasons}S {show.episodes}E</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-1 mt-1">
                {show.genre.slice(0, 2).map((genre) => (
                  <span key={genre} className="text-gray-400 text-xs bg-gray-800 px-2 py-1 rounded">
                    {genre}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredShows.length === 0 && (
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold text-white mb-4">
            No TV shows found
          </h2>
          <p className="text-gray-400">
            Try adjusting your search or filter criteria
          </p>
        </div>
      )}

      {selectedShow && (
        <TVShowDetails
          show={selectedShow}
          onClose={() => setSelectedShow(null)}
          onPlay={handlePlayShow}
        />
      )}
      
      <Footer />
    </div>
  );
}