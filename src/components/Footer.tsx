export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12 px-4 md:px-16 mt-16">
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
              <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="/movies" className="hover:text-white transition-colors">Movies</a></li>
              <li><a href="/tv-shows" className="hover:text-white transition-colors">TV Shows</a></li>
              <li><a href="/my-list" className="hover:text-white transition-colors">My List</a></li>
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
  );
}