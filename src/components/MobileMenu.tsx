import { X, Home, Film, Tv, Heart, User } from 'lucide-react';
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

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  if (!isOpen) return null;

  const menuItems = [
    { icon: Home, label: 'Home', href: '/' },
    { icon: Film, label: 'Movies', href: '/movies' },
    { icon: Tv, label: 'TV Shows', href: '/tv-shows' },
    { icon: Heart, label: 'My List', href: '/my-list' },
    { icon: User, label: 'Profile', href: '#profile' },
  ];

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      
      <div className="fixed top-0 left-0 w-80 h-full bg-gray-900 border-r border-gray-800">
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <h2 className="text-2xl font-bold text-red-600">J Movie</h2>
          <Button
            onClick={onClose}
            variant="ghost"
            size="icon"
            className="text-white hover:bg-gray-800"
          >
            <X size={24} />
          </Button>
        </div>
        
        <nav className="py-6">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={onClose}
              className="flex items-center space-x-4 px-6 py-4 text-white hover:bg-gray-800 transition-colors"
            >
              <item.icon size={24} />
              <span className="text-lg">{item.label}</span>
            </a>
          ))}
        </nav>
        
        <div className="absolute bottom-6 left-6 right-6">
          <div className="flex items-center space-x-3 p-4 bg-gray-800 rounded-lg">
            <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
              <span className="text-white font-semibold">J</span>
            </div>
            <div>
              <p className="text-white font-semibold">John Doe</p>
              <p className="text-gray-400 text-sm">Premium Member</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}