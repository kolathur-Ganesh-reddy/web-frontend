import { useState, useEffect } from 'react';
import { Play, Info, Trash2, Heart, Clock, Star, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { allMovies, Movie } from '@/data/movies';
import { allTVShows, TVShow } from '@/data/tvShows';
import MovieDetails from '@/components/MovieDetails';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import MobileMenu from '@/components/MobileMenu';
import { useNavigate } from "react-router-dom";

interface MyListItem {
  id: number;
  type: 'movie' | 'tvshow';
  addedAt: Date;
  progress?: number;
  lastWatched?: Date;
}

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
              </div>
              
              <div className="flex flex-wrap gap-4 mb-6">
                <Button 
                  onClick={() => onPlay(show)}
                  className="bg-white text-black hover:bg-gray-200 px-8 py-3 text-lg font-semibold flex items-center gap-2"
                >
                  <Play size={20} fill="currentColor" />
                  Play S1 E1
                </Button>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            <p className="text-gray-200 text-lg leading-relaxed">
              {show.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MyList() {
  const [myListItems, setMyListItems] = useState<MyListItem[]>([]);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [selectedShow, setSelectedShow] = useState<TVShow | null>(null);
  const [activeTab, setActiveTab] = useState('all');
  const [isPlaying, setIsPlaying] = useState(false);
  const [playingContent, setPlayingContent] = useState<Movie | TVShow | null>(null);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const sampleItems: MyListItem[] = [
      { id: 1, type: 'movie', addedAt: new Date('2024-01-15'), progress: 45, lastWatched: new Date('2024-01-20') },
      { id: 2, type: 'movie', addedAt: new Date('2024-01-10') },
      { id: 3, type: 'tvshow', addedAt: new Date('2024-01-12'), progress: 78, lastWatched: new Date('2024-01-22') },
      { id: 4, type: 'movie', addedAt: new Date('2024-01-08'), progress: 100, lastWatched: new Date('2024-01-18') },
      { id: 1, type: 'tvshow', addedAt: new Date('2024-01-05') },
    ];
    setMyListItems(sampleItems);
  }, []);

  const getContentById = (id: number, type: 'movie' | 'tvshow'): Movie | TVShow | undefined => {
    if (type === 'movie') {
      return allMovies.find(movie => movie.id === id);
    } else {
      return allTVShows.find(show => show.id === id);
    }
  };

  const removeFromList = (id: number, type: 'movie' | 'tvshow') => {
    setMyListItems(prev => prev.filter(item => !(item.id === id && item.type === type)));
  };

  const handlePlayContent = (content: Movie | TVShow) => {
    setPlayingContent(content);
    setIsPlaying(true);
    setSelectedMovie(null);
    setSelectedShow(null);
  };

  const handleClosePlayer = () => {
    setIsPlaying(false);
    setPlayingContent(null);
  };

  const filteredItems = myListItems.filter(item => {
    if (activeTab === 'all') return true;
    if (activeTab === 'movies') return item.type === 'movie';
    if (activeTab === 'tvshows') return item.type === 'tvshow';
    if (activeTab === 'continue') return item.progress && item.progress > 0 && item.progress < 100;
    if (activeTab === 'completed') return item.progress === 100;
    return true;
  });

  // ✅ Video Player Component
  const ContentPlayer = ({ content, onClose }: { content: Movie | TVShow; onClose: () => void }) => (
    <div className="fixed inset-0 z-50 bg-black">
      <div className="relative w-full h-full flex flex-col">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-black/50 text-white hover:bg-black/70 rounded-full p-2 transition-colors"
        >
          ✕
        </button>

        {/* Replace with your own videoUrl from movies / tvShows */}
        <video
          src={(content as any).videoUrl}
          controls
          autoPlay
          className="w-full h-full object-contain bg-black"
        />
      </div>
    </div>
  );

  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black pt-20 px-4 md:px-16">
      {/* Header */}
      <Header 
        onSearch={setSearchQuery}
        onMenuClick={() => setIsMobileMenuOpen(true)}
      />

      <MobileMenu 
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      {isPlaying && playingContent && (
        <ContentPlayer content={playingContent} onClose={handleClosePlayer} />
      )}

      {/* Back Button */}
      <div className="mb-8">
        <Button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 mb-6 bg-gray-800 text-white hover:bg-gray-700 rounded-lg px-4 py-2"
        >
          <ArrowLeft size={18} />
          Back
        </Button>
        <div className="flex items-center gap-4 mb-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">My List</h1>
            <p className="text-gray-400 text-lg">Your saved movies and TV shows</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
        <TabsList className="bg-gray-800 border-gray-700">
          <TabsTrigger value="all" className="data-[state=active]:bg-red-600">
            All ({myListItems.length})
          </TabsTrigger>
          <TabsTrigger value="movies" className="data-[state=active]:bg-red-600">
            Movies ({myListItems.filter(item => item.type === 'movie').length})
          </TabsTrigger>
          <TabsTrigger value="tvshows" className="data-[state=active]:bg-red-600">
            TV Shows ({myListItems.filter(item => item.type === 'tvshow').length})
          </TabsTrigger>
          <TabsTrigger value="continue" className="data-[state=active]:bg-red-600">
            Continue Watching ({myListItems.filter(item => item.progress && item.progress > 0 && item.progress < 100).length})
          </TabsTrigger>
          <TabsTrigger value="completed" className="data-[state=active]:bg-red-600">
            Completed ({myListItems.filter(item => item.progress === 100).length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-8">
          {filteredItems.length === 0 ? (
            <div className="text-center py-20">
              <Heart className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-white mb-4">
                {activeTab === 'all' ? 'Your list is empty' : 
                 activeTab === 'continue' ? 'Nothing to continue watching' :
                 activeTab === 'completed' ? 'No completed content' :
                 `No ${activeTab} in your list`}
              </h2>
              <p className="text-gray-400 mb-6">
                {activeTab === 'all' 
                  ? 'Start adding movies and TV shows to your list'
                  : `Add some ${activeTab} to see them here`
                }
              </p>
              <Button 
                onClick={() => window.location.href = '#home'}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                Browse Content
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredItems.map((item) => {
                const content = getContentById(item.id, item.type);
                if (!content) return null;

                return (
                  <div key={`${item.type}-${item.id}`} className="bg-gray-800 rounded-lg overflow-hidden group hover:bg-gray-750 transition-colors">
                    <div className="relative">
                      <img
                        src={content.poster}
                        alt={content.title}
                        className="w-full h-64 object-cover"
                      />
                      
                      {item.progress && item.progress > 0 && (
                        <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-2">
                          <div className="flex items-center justify-between text-sm text-white mb-1">
                            <span>{item.progress}% completed</span>
                            {item.lastWatched && (
                              <span className="text-gray-300">
                                {item.lastWatched.toLocaleDateString()}
                              </span>
                            )}
                          </div>
                          <div className="w-full bg-gray-600 h-1 rounded">
                            <div 
                              className="bg-red-600 h-1 rounded transition-all"
                              style={{ width: `${item.progress}%` }}
                            />
                          </div>
                        </div>
                      )}
                      
                      <div className="absolute top-2 right-2">
                        <Button
                          onClick={() => removeFromList(item.id, item.type)}
                          size="icon"
                          variant="ghost"
                          className="bg-black/50 text-white hover:bg-red-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-white font-semibold text-lg line-clamp-2 flex-1">
                          {content.title}
                        </h3>
                        <Badge variant="secondary" className="ml-2 bg-gray-700 text-gray-300">
                          {item.type === 'movie' ? 'Movie' : 'TV Show'}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center space-x-4 mb-3 text-sm text-gray-400">
                        <div className="flex items-center space-x-1">
                          <Star size={14} className="text-yellow-500 fill-current" />
                          <span>{content.rating}</span>
                        </div>
                        <span>{content.year}</span>
                        {'seasons' in content && (
                          <span>{content.seasons}S {content.episodes}E</span>
                        )}
                        {'duration' in content && (
                          <span>{content.duration}</span>
                        )}
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2 text-xs text-gray-500">
                          <Clock size={12} />
                          <span>Added {item.addedAt.toLocaleDateString()}</span>
                        </div>
                        
                        <div className="flex space-x-2">
                          <Button
                            onClick={() => handlePlayContent(content)}
                            size="sm"
                            className="bg-white text-black hover:bg-gray-200"
                          >
                            <Play size={14} fill="currentColor" className="mr-1" />
                            {item.progress && item.progress > 0 && item.progress < 100 ? 'Continue' : 'Play'}
                          </Button>
                          
                          <Button
                            onClick={() => {
                              if (item.type === 'movie') {
                                setSelectedMovie(content as Movie);
                              } else {
                                setSelectedShow(content as TVShow);
                              }
                            }}
                            size="sm"
                            variant="outline"
                            className="border-gray-600 text-gray-300 hover:bg-gray-700"
                          >
                            <Info size={14} />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {selectedMovie && (
        <MovieDetails
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
          onPlay={handlePlayContent}
        />
      )}

      {selectedShow && (
        <TVShowDetails
          show={selectedShow}
          onClose={() => setSelectedShow(null)}
          onPlay={handlePlayContent}
        />
      )}
      
      <Footer />
    </div>
  );
}
