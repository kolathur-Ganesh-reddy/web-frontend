import { Movie } from '@/data/movies';
import { Play, Plus, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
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

interface SearchResultsProps {
  movies: Movie[];
  query: string;
  onMovieClick: (movie: Movie) => void;
  onPlayMovie: (movie: Movie) => void;
}

export default function SearchResults({ movies, query, onMovieClick, onPlayMovie }: SearchResultsProps) {
  if (movies.length === 0) {
    return (
      <div className="min-h-screen bg-black pt-20 px-4 md:px-16">
        <div className="text-center py-20">
          <h2 className="text-3xl font-bold text-white mb-4">
            No results found for "{query}"
          </h2>
          <p className="text-gray-400 text-lg">
            Try searching for something else
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black pt-20 px-4 md:px-16">
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">
        Search results for "{query}" ({movies.length} {movies.length === 1 ? 'result' : 'results'})
      </h2>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {movies.map((movie) => (
          <div 
            key={movie.id}
            className="group cursor-pointer transform transition-all duration-300 hover:scale-105"
            onClick={() => onMovieClick(movie)}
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
                    onClick={(e) => {
                      e.stopPropagation();
                      onPlayMovie(movie);
                    }}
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
                    onClick={(e) => {
                      e.stopPropagation();
                      onMovieClick(movie);
                    }}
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
              <div className="flex items-center space-x-2 mt-1">
                <span className="text-red-500 text-sm">{movie.rating}/10</span>
                <span className="text-gray-400 text-sm">{movie.year}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}