import { Play, Info, Plus } from 'lucide-react';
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

interface HeroSectionProps {
  movie: Movie;
  onWatchNow: (movie: Movie) => void;
  onMoreInfo: (movie: Movie) => void;
}

export default function HeroSection({ movie, onWatchNow, onMoreInfo }: HeroSectionProps) {
  return (
    <section className="relative h-screen flex items-center">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${movie.backdrop})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
      </div>
      
      <div className="relative z-10 max-w-2xl px-4 md:px-16 pt-20">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight">
          {movie.title}
        </h1>
        
        <div className="flex items-center space-x-4 mb-6 text-sm md:text-base">
          <span className="bg-red-600 text-white px-2 py-1 rounded text-xs font-semibold">
            {movie.rating}/10 IMDb
          </span>
          <span className="text-gray-300">{movie.year}</span>
          <span className="text-gray-300">{movie.duration}</span>
          <span className="border border-gray-400 px-2 py-1 text-gray-300 text-xs">
            HD
          </span>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {movie.genre.map((g) => (
            <span key={g} className="text-gray-300 text-sm">
              {g}
            </span>
          )).reduce((prev, curr, index) => [
            ...prev, 
            index > 0 && <span key={`sep-${index}`} className="text-gray-500">•</span>, 
            curr
          ], [] as React.ReactNode[])}
        </div>
        
        <p className="text-gray-200 text-lg md:text-xl mb-8 max-w-xl leading-relaxed">
          {movie.description}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <Button 
            onClick={() => onWatchNow(movie)}
            className="bg-white text-black hover:bg-gray-200 px-8 py-3 text-lg font-semibold flex items-center gap-2"
          >
            <Play size={20} fill="currentColor" />
            Play
          </Button>
          
          <Button 
            onClick={() => onMoreInfo(movie)}
            variant="secondary"
            className="bg-gray-600/70 text-white hover:bg-gray-600 px-8 py-3 text-lg font-semibold flex items-center gap-2 backdrop-blur-sm"
          >
            <Info size={20} />
            More Info
          </Button>
          
          <Button 
            variant="ghost"
            className="border-2 border-gray-400 text-white hover:border-white hover:bg-white/10 p-3 rounded-full"
          >
            <Plus size={24} />
          </Button>
        </div>
      </div>
    </section>
  );
}