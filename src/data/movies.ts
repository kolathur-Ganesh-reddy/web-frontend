export interface Movie {
  id: number;
  title: string;
  description: string;
  poster: string;
  backdrop: string;
  year: number;
  rating: number;
  genre: string[];
  duration: string;
  trailer?: string;
   videoUrl?: string;  // Direct video file (mp4, etc.)
}

export const featuredMovie: Movie = {
  id: 1,
  title: "Avengers: Endgame",
  description: "After the devastating events of Avengers: Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos' actions and restore balance to the universe.",
  poster: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
  backdrop: "https://image.tmdb.org/t/p/original/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg",
  year: 2019,
  rating: 8.4,
  genre: ["Action", "Adventure", "Drama"],
  duration: "3h 1m",
  trailer: "https://www.youtube.com/watch?v=TcMBFSGVi1c",
  videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" // sample mp4
};

export const movieCategories = {
  trending: [
    {
      id: 2,
      title: "Spider-Man: No Way Home",
      poster: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/14QbnygCuTO0vl7CAFmPf1fgZfV.jpg",
      year: 2021,
      rating: 8.2,
      genre: ["Action", "Adventure", "Fantasy"],
      duration: "2h 28m",
      description: "With Spider-Man's identity now revealed, Peter asks Doctor Strange for help. When a spell goes wrong, dangerous foes from other worlds start to appear, forcing Peter to discover what it truly means to be Spider-Man.",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" // sample mp4
    },
    {
      id: 3,
      title: "The Batman",
      poster: "https://image.tmdb.org/t/p/w500/b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/5P8SmMzSNYikXpxil6BYzJ16611.jpg",
      year: 2022,
      rating: 7.8,
      genre: ["Action", "Crime", "Drama"],
      duration: "2h 56m",
      description: "In his second year of fighting crime, Batman uncovers corruption in Gotham City that connects to his own family while facing a serial killer known as the Riddler.",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" // sample mp4
    },
    {
      id: 4,
      title: "Top Gun: Maverick",
      poster: "https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DX17ljH.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/odJ4hx6g6vBt4lBWKFD1tI8WS4x.jpg",
      year: 2022,
      rating: 8.3,
      genre: ["Action", "Drama"],
      duration: "2h 11m",
      description: "After thirty years, Maverick is still pushing the envelope as a top naval aviator, but must confront ghosts of his past when he leads TOP GUN's elite graduates on a mission that demands the ultimate sacrifice from those chosen to fly it.",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" // sample mp4
    },
    {
      id: 5,
      title: "Black Panther: Wakanda Forever",
      poster: "https://image.tmdb.org/t/p/w500/sv1xJUazXeYqALzczSZ3O6nkH75.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/xDMIl84Qo5Tsu62c9DGWhmPI67A.jpg",
      year: 2022,
      rating: 6.7,
      genre: ["Action", "Adventure", "Drama"],
      duration: "2h 41m",
      description: "Queen Ramonda, Shuri, M'Baku, Okoye and the Dora Milaje fight to protect their nation from intervening world powers in the wake of King T'Challa's death.",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" // sample mp4
    },
    {
      id: 6,
      title: "Avatar: The Way of Water",
      poster: "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/s16H6tpK2utvwDtzZ8Qy4qm5Emw.jpg",
      year: 2022,
      rating: 7.6,
      genre: ["Action", "Adventure", "Fantasy"],
      duration: "3h 12m",
      description: "Set more than a decade after the events of the first film, learn the story of the Sully family (Jake, Neytiri, and their kids), the trouble that follows them, the lengths they go to keep each other safe, the battles they fight to stay alive, and the tragedies they endure.",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" // sample mp4
    }
  ],
  action: [
    {
      id: 7,
      title: "John Wick: Chapter 4",
      poster: "https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/fgsHxz21B27hOOqQBiw9L6yWcM7.jpg",
      year: 2023,
      rating: 7.7,
      genre: ["Action", "Thriller"],
      duration: "2h 49m",
      description: "With the price on his head ever increasing, John Wick uncovers a path to defeating The High Table. But before he can earn his freedom, Wick must face off against a new enemy with powerful alliances across the globe and forces that turn old friends into foes.",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" // sample mp4
    },
    {
      id: 8,
      title: "Fast X",
      poster: "https://image.tmdb.org/t/p/w500/fiVW06jE7z9YnO4trhaMEdclSiC.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/4XM8DUTQb3lhLemJC51Jx4a2EuA.jpg",
      year: 2023,
      rating: 5.8,
      genre: ["Action", "Crime", "Thriller"],
      duration: "2h 21m",
      description: "Over many missions and against impossible odds, Dom Toretto and his family have outsmarted, out-nerved and outdriven every foe in their path. Now, they confront the most lethal opponent they've ever faced: A terrifying threat emerging from the shadows of the past who's fueled by blood revenge, and who is determined to shatter this family and destroy everything—and everyone—that Dom loves, forever.",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" // sample mp4
    },
    {
      id: 9,
      title: "Mission: Impossible – Dead Reckoning Part One",
      poster: "https://image.tmdb.org/t/p/w500/NNxYkU70HPurnNCSiCjYAmacwm.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/628Dep6AxEtDxjZoGP78TsOxYbK.jpg",
      year: 2023,
      rating: 7.7,
      genre: ["Action", "Adventure", "Thriller"],
      duration: "2h 43m",
      description: "Ethan Hunt and his IMF team embark on their most dangerous mission yet: To track down a terrifying new weapon that threatens all of humanity before it falls into the wrong hands.",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" // sample mp4
    },
    {
      id: 10,
      title: "Extraction 2",
      poster: "https://image.tmdb.org/t/p/w500/7gKI9hpEMcZUQpNgKrkDzJpbnNS.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/zaapQ1zjKe2BGhhowh5pM251Gpl.jpg",
      year: 2023,
      rating: 7.0,
      genre: ["Action", "Thriller"],
      duration: "2h 2m",
      description: "Tasked with extracting a family who is at the mercy of a Georgian gangster, Tyler Rake infiltrates one of the world's deadliest prisons to save them. But when the extraction gets hot, and the gangster dies in the heat of battle, his equally ruthless brother tracks down Rake and his team to Sydney, in order to get revenge.",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" // sample mp4
    }
  ],
  comedy: [
    {
      id: 11,
      title: "Barbie",
      poster: "https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/ctMserH8g2SeOAnCw5gFjdQF8mo.jpg",
      year: 2023,
      rating: 7.0,
      genre: ["Adventure", "Comedy", "Fantasy"],
      duration: "1h 54m",
      description: "Barbie and Ken are having the time of their lives in the colorful and seemingly perfect world of Barbie Land. However, when they get a chance to go to the real world, they soon discover the joys and perils of living among humans.",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" // sample mp4
    },
    {
      id: 12,
      title: "The Super Mario Bros. Movie",
      poster: "https://image.tmdb.org/t/p/w500/qNBAXBIQlnOThrVvA6mA2B5ggV6.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/4fLZUr1e65hKPPVw0R3PmKFKxj1.jpg",
      year: 2023,
      rating: 7.0,
      genre: ["Animation", "Adventure", "Comedy"],
      duration: "1h 32m",
      description: "While working underground to fix a water main, Brooklyn plumbers—and brothers—Mario and Luigi are transported down a mysterious pipe and wander into a magical new world. But when the brothers are separated, Mario embarks on an epic quest to find Luigi.",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" // sample mp4
    },
    {
      id: 13,
      title: "Guardians of the Galaxy Vol. 3",
      poster: "https://image.tmdb.org/t/p/w500/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg",
      backdrop: "/images/Guardians.jpg",
      year: 2023,
      rating: 8.0,
      genre: ["Action", "Adventure", "Comedy"],
      duration: "2h 30m",
      description: "Peter Quill, still reeling from the loss of Gamora, must rally his team around him to defend the universe along with protecting one of their own. A mission that, if not completed successfully, could quite possibly lead to the end of the Guardians as we know them.",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" // sample mp4
    }
  ],
  drama: [
    {
      id: 14,
      title: "Oppenheimer",
      poster: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg",
      year: 2023,
      rating: 8.3,
      genre: ["Biography", "Drama", "History"],
      duration: "3h",
      description: "The story of J. Robert Oppenheimer's role in the development of the atomic bomb during World War II.",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" // sample mp4
    },
    {
      id: 15,
      title: "Killers of the Flower Moon",
      poster: "https://image.tmdb.org/t/p/w500/dB6Krk806zeqd0YNp2ngQ9zXteH.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/7I6VUdPj6tQECNHdviJkUHD2u89.jpg",
      year: 2023,
      rating: 7.6,
      genre: ["Crime", "Drama", "History"],
      duration: "3h 26m",
      description: "When oil is discovered in 1920s Oklahoma under Osage Nation land, the Osage people are murdered one by one—until the FBI steps in to unravel the mystery.",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" // sample mp4
    }
  ]
};

export const allMovies = [
  featuredMovie,
  ...movieCategories.trending,
  ...movieCategories.action,
  ...movieCategories.comedy,
  ...movieCategories.drama
];