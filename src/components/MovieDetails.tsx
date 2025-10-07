import { X, Play, Plus, ThumbsUp, Download, Share } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Movie } from '@/data/movies';
import { useState, useEffect } from 'react';
import { todoService, Todo } from '@/services/todoService';
import { useToast } from '@/hooks/use-toast';

export function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    try {
      const data = await todoService.getTodos();
      setTodos(data);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load todos",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      {todos.map(todo => (
        <div key={todo.id}>
          <h3>{todo.title}</h3>
          <p>Status: {todo.completed ? 'Completed' : 'Pending'}</p>
        </div>
      ))}
    </div>
  );
}

interface MovieDetailsProps {
  movie: Movie;
  onClose: () => void;
  onPlay: (movie: Movie) => void;
}

export default function MovieDetails({ movie, onClose, onPlay }: MovieDetailsProps) {
  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm">
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="bg-gray-900 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-auto">
          <div className="relative">
            <img
              src={movie.backdrop}
              alt={movie.title}
              className="w-full h-[400px] object-cover rounded-t-lg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent rounded-t-lg" />
            
            <Button
              onClick={onClose}
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 bg-black/50 text-white hover:bg-black/70 rounded-full"
            >
              <X size={24} />
            </Button>
            
            <div className="absolute bottom-6 left-6 right-6">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                {movie.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <span className="bg-red-600 text-white px-3 py-1 rounded text-sm font-semibold">
                  {movie.rating}/10 IMDb
                </span>
                <span className="text-white">{movie.year}</span>
                <span className="text-white">{movie.duration}</span>
                <span className="border border-gray-400 px-2 py-1 text-white text-sm">
                  HD
                </span>
              </div>
              
              <div className="flex flex-wrap gap-4 mb-6">
                <Button 
                  onClick={() => onPlay(movie)}
                  className="bg-white text-black hover:bg-gray-200 px-8 py-3 text-lg font-semibold flex items-center gap-2"
                >
                  <Play size={20} fill="currentColor" />
                  Play
                </Button>
                
                <Button 
                  variant="secondary"
                  className="bg-gray-600/70 text-white hover:bg-gray-600 px-6 py-3 flex items-center gap-2"
                >
                  <Plus size={20} />
                  My List
                </Button>
                
                <Button 
                  variant="ghost"
                  className="border-2 border-gray-400 text-white hover:border-white hover:bg-white/10 p-3 rounded-full"
                >
                  <ThumbsUp size={20} />
                </Button>
                
                <Button 
                  variant="ghost"
                  className="border-2 border-gray-400 text-white hover:border-white hover:bg-white/10 p-3 rounded-full"
                >
                  <Download size={20} />
                </Button>
                
                <Button 
                  variant="ghost"
                  className="border-2 border-gray-400 text-white hover:border-white hover:bg-white/10 p-3 rounded-full"
                >
                  <Share size={20} />
                </Button>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-2">
                <p className="text-gray-200 text-lg leading-relaxed mb-6">
                  {movie.description}
                </p>
                
                <div className="mb-4">
                  <h3 className="text-white font-semibold mb-2">Genres:</h3>
                  <div className="flex flex-wrap gap-2">
                    {movie.genre.map((genre) => (
                      <span 
                        key={genre}
                        className="bg-gray-700 text-gray-200 px-3 py-1 rounded-full text-sm"
                      >
                        {genre}
                      </span>
                    ))}
                  </div>
                </div>
                
                {movie.trailer && (
                  <div className="mb-4">
                    <h3 className="text-white font-semibold mb-2">Trailer:</h3>
                    <Button 
                      variant="outline"
                      className="border-red-600 text-red-400 hover:bg-red-600 hover:text-white"
                    >
                      Watch Trailer
                    </Button>
                  </div>
                )}
              </div>
              
              <div>
                <div className="bg-gray-800 rounded-lg p-4">
                  <h3 className="text-white font-semibold mb-3">Movie Info</h3>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-gray-400">Release Year:</span>
                      <span className="text-white ml-2">{movie.year}</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Duration:</span>
                      <span className="text-white ml-2">{movie.duration}</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Rating:</span>
                      <span className="text-white ml-2">{movie.rating}/10</span>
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