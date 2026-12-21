// Authentic poster URLs returned by the site's authenticated TMDB lookup.
// Seed the current homepage releases so initial HTML can request them immediately.
// Other catalog titles use the on-demand TMDB lookup and browser cache.
const posterManifest = {
  'Avengers: Doomsday|2026': 'https://image.tmdb.org/t/p/w500/jzPwsojjFStf5lR5Nm07w2hH56G.jpg',
  'Zero A.D.: The Birth of Christ|2026': 'https://image.tmdb.org/t/p/w500/dUeEofJFpp04OjRr2hatZGCFrlR.jpg',
  'The Man with the Bag|2026': 'https://image.tmdb.org/t/p/w500/s5nq2q5tB9N0nUYsZE9LR1BuQw6.jpg',
  'The Cat in the Hat|2026': 'https://image.tmdb.org/t/p/w500/mWN6knIVJ2o7eGwSm7mOgSCwNUc.jpg'
};
