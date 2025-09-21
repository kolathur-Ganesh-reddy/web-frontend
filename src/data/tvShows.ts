export interface TVShow {
  id: number;
  title: string;
  description: string;
  poster: string;
  backdrop: string;
  year: number;
  rating: number;
  genre: string[];
  seasons: number;
  episodes: number;
  status: 'Ongoing' | 'Completed' | 'Upcoming';
  videoUrl?: string; // ✅ new field for video playback
}

export const featuredTVShow: TVShow = {
  id: 1,
  title: "Stranger Things",
  description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.",
  poster: "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
  backdrop: "https://image.tmdb.org/t/p/original/56v2KjBlU4XaOv9rVYEQypROD7P.jpg",
  year: 2016,
  rating: 8.7,
  genre: ["Drama", "Fantasy", "Horror"],
  seasons: 4,
  episodes: 42,
  status: "Completed",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" // ✅ sample trailer/video
};

export const tvShowCategories = {
  trending: [
    {
      id: 2,
      title: "The Last of Us",
      poster: "https://image.tmdb.org/t/p/w500/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/uDgy6hyPd82kOHh6I95FLtLnj6p.jpg",
      year: 2023,
      rating: 8.8,
      genre: ["Action", "Drama", "Horror"],
      seasons: 1,
      episodes: 9,
      status: "Ongoing" as const,
      description: "After a global pandemic destroys civilization, a hardened survivor takes charge of a 14-year-old girl who may be humanity's last hope.",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" // ✅ sample trailer/video
    },
    {
      id: 3,
      title: "Wednesday",
      poster: "https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczOkv.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/iHSwvRVsRyxpX7FE7GbviaDvgGZ.jpg",
      year: 2022,
      rating: 8.1,
      genre: ["Comedy", "Crime", "Fantasy"],
      seasons: 1,
      episodes: 8,
      status: "Ongoing" as const,
      description: "Follow Wednesday Addams' years as a student at Nevermore Academy, where she attempts to master her emerging psychic ability.",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" // ✅ sample trailer/video
    },
    {
      id: 4,
      title: "House of the Dragon",
      poster: "https://image.tmdb.org/t/p/w500/7QMsOTMUswlwxJP0rTTZfmz2tX2.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/t9XkeE7HzOsdQcDDDapDYh8Rrmt.jpg",
      year: 2022,
      rating: 8.4,
      genre: ["Action", "Adventure", "Drama"],
      seasons: 2,
      episodes: 18,
      status: "Ongoing" as const,
      description: "The Targaryen dynasty is at the absolute apex of its power, with more than 15 dragons under their yoke. Most empires crumble from such heights.",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" // ✅ sample trailer/video
    },
    {
      id: 5,
      title: "The Bear",
      poster: "https://image.tmdb.org/t/p/w500/sHFlbKS3WLqMnp9t2ghADIJFnuQ.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/zPIug5giU8oug6Xes5K1sTfQJxY.jpg",
      year: 2022,
      rating: 8.7,
      genre: ["Comedy", "Drama"],
      seasons: 3,
      episodes: 28,
      status: "Ongoing" as const,
      description: "A young chef from the fine dining world comes home to Chicago to run his family sandwich shop.",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" // ✅ sample trailer/video
    }
  ],
  drama: [
    {
      id: 6,
      title: "Breaking Bad",
      poster: "https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg",
      year: 2008,
      rating: 9.5,
      genre: ["Crime", "Drama", "Thriller"],
      seasons: 5,
      episodes: 62,
      status: "Completed" as const,
      description: "A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine.",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" // ✅ sample trailer/video
    },
    {
      id: 7,
      title: "Better Call Saul",
      poster: "/images/Legal.jpg",
      backdrop: "/images/BetterCallSaul.jpg",
      year: 2015,
      rating: 8.8,
      genre: ["Crime", "Drama"],
      seasons: 6,
      episodes: 63,
      status: "Completed" as const,
      description: "The trials and tribulations of criminal lawyer Jimmy McGill in the time before he established his strip-mall law office in Albuquerque.",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" // ✅ sample trailer/video
    }
  ],
  comedy: [
    {
      id: 8,
      title: "The Office",
      poster: "https://image.tmdb.org/t/p/w500/7DJKHzAi83BmQrWLrYYOqcoKfhR.jpg",
      backdrop: "/images/office.jpg",
      year: 2005,
      rating: 9.0,
      genre: ["Comedy"],
      seasons: 9,
      episodes: 201,
      status: "Completed" as const,
      description: "A mockumentary on a group of typical office workers, where the workday consists of ego clashes, inappropriate behavior, and tedium.",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" // ✅ sample trailer/video
    },
    {
      id: 9,
      title: "Brooklyn Nine-Nine",
      poster: "https://image.tmdb.org/t/p/w500/hgRMSOt7a1b8qyQR68vUixJPang.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/ncC9ZgZuKOdaVm7yXinUn26Qyok.jpg",
      year: 2013,
      rating: 8.4,
      genre: ["Comedy", "Crime"],
      seasons: 8,
      episodes: 153,
      status: "Completed" as const,
      description: "Comedy series following the exploits of Det. Jake Peralta and his diverse, lovable colleagues as they police the NYPD's 99th Precinct.",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" // ✅ sample trailer/video
    }
  ],
  action: [
    {
      id: 10,
      title: "The Mandalorian",
      poster: "https://image.tmdb.org/t/p/w500/sWgBv7LV2PRoQgkxwlibdGXKz1S.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/9ijMGlJKqcslswWUzTEwScm82Gs.jpg",
      year: 2019,
      rating: 8.7,
      genre: ["Action", "Adventure", "Fantasy"],
      seasons: 3,
      episodes: 24,
      status: "Ongoing" as const,
      description: "The travels of a lone bounty hunter in the outer reaches of the galaxy, far from the authority of the New Republic.",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" // ✅ sample trailer/video
    }
  ]
};

export const allTVShows = [
  featuredTVShow,
  ...tvShowCategories.trending,
  ...tvShowCategories.drama,
  ...tvShowCategories.comedy,
  ...tvShowCategories.action
];