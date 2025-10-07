import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play, Plus, ThumbsUp, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Movie } from '@/data/movies';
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

interface MovieRowProps {
  title: string;
  movies: Movie[];
  onMovieClick: (movie: Movie) => void;
  onPlayMovie: (movie: Movie) => void;
}

export default function MovieRow({ title, movies, onMovieClick, onPlayMovie }: MovieRowProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hoveredMovie, setHoveredMovie] = useState<number | null>(null);
  
  const itemsPerPage = 6;
  const totalPages = Math.ceil(movies.length / itemsPerPage);
  
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalPages);
  };
  
  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalPages) % totalPages);
  };
  
  const currentMovies = movies.slice(
    currentIndex * itemsPerPage,
    (currentIndex + 1) * itemsPerPage
  );

  return (
    <div className="mb-8">
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 px-4 md:px-16">
        {title}
      </h2>
      
      <div className="relative group">
        <div className="flex overflow-hidden px-4 md:px-16">
          <div className="flex space-x-2 transition-transform duration-500 ease-in-out">
            {currentMovies.map((movie) => (
              <div 
                key={movie.id}
                className="relative min-w-[200px] md:min-w-[250px] lg:min-w-[300px] cursor-pointer transform transition-all duration-300 hover:scale-105"
                onMouseEnter={() => setHoveredMovie(movie.id)}
                onMouseLeave={() => setHoveredMovie(null)}
                onClick={() => onMovieClick(movie)}
              >
                <div className="relative overflow-hidden rounded-lg">
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="w-full h-[300px] md:h-[375px] lg:h-[450px] object-cover"
                  />
                  
                  {hoveredMovie === movie.id && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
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
                          size="icon"
                          variant="ghost"
                          className="border-2 border-gray-400 text-white hover:border-white rounded-full"
                        >
                          <ThumbsUp size={16} />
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
                          <ChevronDown size={16} />
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="mt-2">
                  <h3 className="text-white font-semibold text-sm md:text-base truncate">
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
        
        {totalPages > 1 && (
          <>
            <Button
              variant="ghost"
              size="icon"
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 bg-black/50 text-white hover:bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity z-10"
            >
              <ChevronLeft size={24} />
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 bg-black/50 text-white hover:bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity z-10"
            >
              <ChevronRight size={24} />
            </Button>
          </>
        )}
      </div>
    </div>
  );
}