import { useState } from 'react';
import { Search, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';

interface HeaderProps {
  onSearch: (query: string) => void;
  onMenuClick: () => void;
}

export default function Header({ onSearch, onMenuClick }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);


   const [registerData, setRegisterData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });


  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
    setIsSearchOpen(false);
  };


   const handleRegister = async () => {
    if (registerData.password !== registerData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(registerData),
      });

      const data = await res.json();
      alert(data.message);
    } catch (err) {
      console.error(err);
      alert("Registration failed!");
    }
  };

  const handleLogin = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginData),
      });

      const data = await res.json();
      alert(data.message);
    } catch (err) {
      console.error(err);
      alert("Login failed!");
    }
  };
 

  return (
    <header
      className="
      fixed top-0 left-0 right-0 z-50
      bg-transparent
      border-b border-gray-800
      shadow-[0_4px_12px_rgba(0,0,0,0.6)]
      transform-gpu
    "
    >
      <div className="flex items-center justify-between px-4 py-3 md:px-8">
        {/* Left Section: Logo + Menu */}
        <div className="flex items-center space-x-6">
          <Button
            variant="ghost"
            size="icon"
            onClick={onMenuClick}
            className="md:hidden text-white hover:bg-red-700/40 
            rounded-xl shadow-[inset_0_2px_6px_rgba(255,255,255,0.1)]
            transition-all duration-300 hover:scale-110"
          >
            <Menu size={24} />
          </Button>

          <div className="flex items-center space-x-10">
            <h1
              className="text-3xl md:text-4xl font-extrabold 
              bg-gradient-to-r from-red-500 to-red-700 
              bg-clip-text text-transparent 
              drop-shadow-[2px_2px_6px_rgba(0,0,0,0.9)]
              tracking-wider
              transform transition-transform duration-300 hover:scale-110
            "
            >
              J Movie
            </h1>

            <nav className="hidden md:flex space-x-8">
              {['Home', 'Movies', 'TV Shows', 'My List'].map((item, i) => (
                <a
                  key={i}
                  href={
                    item === 'Home'
                      ? '/'
                      : `/${item.toLowerCase().replace(' ', '-')}`
                  }
                  className="relative text-white text-lg font-medium
                    hover:text-red-400 transition-colors
                    after:content-[''] after:absolute after:w-0 after:h-[2px] 
                    after:bg-red-500 after:left-0 after:-bottom-1
                    hover:after:w-full after:transition-all after:duration-300"
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Right Section: Search + Avatar */}
        <div className="flex items-center space-x-4">
          {isSearchOpen ? (
            <form onSubmit={handleSearch} className="flex items-center">
              <Input
                type="text"
                placeholder="Search movies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-52 md:w-64 
                  bg-gray-900 border border-gray-700 text-white placeholder-gray-400
                  rounded-xl shadow-inner shadow-black/70
                  focus:ring-2 focus:ring-red-600
                  transition-all duration-300
                "
                autoFocus
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setIsSearchOpen(false)}
                className="ml-2 text-white hover:bg-red-700/40 rounded-xl shadow-lg transition-transform hover:scale-110"
              >
                <X size={20} />
              </Button>
            </form>
          ) : (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSearchOpen(true)}
              className="text-white hover:bg-red-700/40 rounded-xl shadow-lg transition-transform hover:scale-110"
            >
              <Search size={20} />
            </Button>
          )}

          {/* Avatar with Login/Registration */}
          <Dialog open={isAuthOpen} onOpenChange={setIsAuthOpen}>
            <DialogTrigger asChild>
              <div
                className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-800 
                  rounded-full flex items-center justify-center cursor-pointer
                  shadow-[inset_2px_2px_6px_rgba(255,255,255,0.2),0_4px_10px_rgba(0,0,0,0.6)]
                  transform hover:scale-110 transition-transform duration-300
                "
              >
                <span className="text-white text-base font-bold drop-shadow-md">
                  J
                </span>
              </div>
            </DialogTrigger>

            <DialogContent className="bg-gray-900 text-white border border-gray-700 rounded-2xl shadow-xl max-w-md">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-center text-red-500">
                  Welcome to J Movie
                </DialogTitle>
              </DialogHeader>

              <Tabs defaultValue="login" className="w-full mt-4">
                <TabsList className="grid grid-cols-2 bg-gray-800 rounded-lg">
                  <TabsTrigger value="login">Login</TabsTrigger>
                  <TabsTrigger value="register">Register</TabsTrigger>
                </TabsList>

                {/* Login Tab */}
                <TabsContent value="login" className="mt-4 space-y-4">
                  <Input
                    type="email"
                    placeholder="Email"
                    value={loginData.email}
                    onChange={(e) =>
                      setLoginData({ ...loginData, email: e.target.value })
                    }
                    className="bg-gray-800 border-gray-700 text-white"
                  />
                  <Input
                    type="password"
                    placeholder="Password"
                     value={loginData.password}
                    onChange={(e) =>
                      setLoginData({ ...loginData, password: e.target.value })
                    }
                    className="bg-gray-800 border-gray-700 text-white"
                  />
                  <Button  onClick={handleLogin} className="w-full bg-red-600 hover:bg-red-700 rounded-xl">
                    Login
                  </Button>
                </TabsContent>

                {/* Register Tab */}
                <TabsContent value="register" className="mt-4 space-y-4">
                  <Input
                    type="text"
                    placeholder="Full Name"
                     value={registerData.fullName}
                    onChange={(e) =>
                      setRegisterData({
                        ...registerData,
                        fullName: e.target.value,
                      })
                    }
                    className="bg-gray-800 border-gray-700 text-white"
                  />
                  <Input
                    type="email"
                    placeholder="Email"
                    className="bg-gray-800 border-gray-700 text-white"
                  />
                  <Input
                    type="password"
                    placeholder="Password"
                     value={registerData.email}
                    onChange={(e) =>
                      setRegisterData({
                        ...registerData,
                        email: e.target.value,
                      })
                    }
                    className="bg-gray-800 border-gray-700 text-white"
                  />
                   <Input
                    type="password"
                    placeholder="Confirm Password"
                    value={registerData.confirmPassword}
                    onChange={(e) =>
                      setRegisterData({
                        ...registerData,
                        confirmPassword: e.target.value,
                      })
                    }
                    className="bg-gray-800 border-gray-700 text-white"
                  />
                  <Button onClick={handleRegister} className="w-full bg-red-600 hover:bg-red-700 rounded-xl">
                    Register
                  </Button>
                </TabsContent>
              </Tabs>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
}
