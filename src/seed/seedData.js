const theatres = [
  {
    id: 'theatre_1',
    name: 'CineBook Premium Hall',
    location: 'Kathmandu Mall, Kathmandu',
    capacity: 100,
  },
  {
    id: 'theatre_2',
    name: 'CineBook IMAX',
    location: 'City Center, Lalitpur',
    capacity: 150,
  },
  {
    id: 'theatre_3',
    name: 'CineBook Downtown',
    location: 'New Road, Kathmandu',
    capacity: 80,
  },
]

// Day shifts for movie showings
const dayShifts = [
  { id: 'morning', name: 'Morning Show', time: '10:00 AM', label: '🌅 Morning (10:00 AM)' },
  { id: 'afternoon', name: 'Afternoon Show', time: '2:00 PM', label: '☀️ Afternoon (2:00 PM)' },
  { id: 'evening', name: 'Evening Show', time: '6:00 PM', label: '🌆 Evening (6:00 PM)' },
  { id: 'night', name: 'Night Show', time: '9:00 PM', label: '🌙 Night (9:00 PM)' },
]

// Generate available dates for the next 7 days
const getAvailableDates = () => {
  const dates = []
  const today = new Date()
  
  for (let i = 0; i < 7; i++) {
    const date = new Date(today)
    date.setDate(today.getDate() + i)
    dates.push({
      id: date.toISOString().split('T')[0],
      date: date,
      label: date.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' }),
      isToday: i === 0,
    })
  }
  
  return dates
}

const availableDates = getAvailableDates()

const seedData = [
  {
    id: '1',
    title: 'The Avengers',
    year: '2012',
    genre: 'Action, Adventure, Sci-Fi',
    poster: 'https://m.media-amazon.com/images/M/MV5BNDYxNjQyMjAtNTdiOS00NGYwLWFmNTAtNThmNTc5MWZiZTU1XkEyXkFqcGc@._V1_.jpg',
    trailer: 'https://www.youtube.com/embed/eOrNdBpGMv8',
    plot: "Earth's mightiest heroes must come together and learn to fight as a team if they are to stop the mischievous Loki and his alien army from enslaving humanity.",
    rating: '8.0',
    price: 350,
  },
  {
    id: '2',
    title: 'Avengers: Endgame',
    year: '2019',
    genre: 'Action, Adventure, Drama',
    poster: 'https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_.jpg',
    trailer: 'https://www.youtube.com/embed/TcMBFSGVi1c',
    plot: "After the devastating events of Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos' actions.",
    rating: '8.4',
    price: 450,
  },
  {
    id: '3',
    title: 'Inception',
    year: '2010',
    genre: 'Action, Adventure, Sci-Fi',
    poster: 'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg',
    trailer: 'https://www.youtube.com/embed/YoHD9XEInc0',
    plot: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    rating: '8.8',
    price: 350,
  },
  {
    id: '4',
    title: 'Interstellar',
    year: '2014',
    genre: 'Adventure, Drama, Sci-Fi',
    poster: 'https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_.jpg',
    trailer: 'https://www.youtube.com/embed/zSWdZVtXT7E',
    plot: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    rating: '8.6',
    price: 400,
  },
  {
    id: '5',
    title: 'The Dark Knight',
    year: '2008',
    genre: 'Action, Crime, Drama',
    poster: 'https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_.jpg',
    trailer: 'https://www.youtube.com/embed/EXeTwQWrcwY',
    plot: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    rating: '9.0',
    price: 350,
  },
  {
    id: '6',
    title: 'Spider-Man: No Way Home',
    year: '2021',
    genre: 'Action, Adventure, Fantasy',
    poster: 'https://m.media-amazon.com/images/M/MV5BZWMyYzFjYTYtNWVjYi00Zjk1LWFmZTgtY2ZiM2QxN2Y3ZDAwXkEyXkFqcGc@._V1_.jpg',
    trailer: 'https://www.youtube.com/embed/JfVOs4VSpmA',
    plot: "With Spider-Man's identity revealed, Peter asks Doctor Strange for help. When a spell goes wrong, dangerous foes from other worlds start to appear.",
    rating: '8.3',
    price: 450,
  },
  {
    id: '7',
    title: 'Oppenheimer',
    year: '2023',
    genre: 'Biography, Drama, History',
    poster: 'https://m.media-amazon.com/images/M/MV5BMTA0NjE3NTktZWU3MS00M2I4LWFhMTktOWY1ZGU5Mjg4ZDdiXkEyXkFqcGc@._V1_.jpg',
    trailer: 'https://www.youtube.com/embed/uYPbbksJxIg',
    plot: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.",
    rating: '8.4',
    price: 450,
  },
  {
    id: '8',
    title: 'Black Panther',
    year: '2018',
    genre: 'Action, Adventure, Sci-Fi',
    poster: 'https://m.media-amazon.com/images/M/MV5BMTg1MTY2MjYzNV5BMl5BanBnXkFtZTgwMTc4NTMwNDI@._V1_.jpg',
    trailer: 'https://www.youtube.com/embed/xjDjIWPwcPU',
    plot: "T'Challa, heir to the hidden but advanced kingdom of Wakanda, must step forward to lead his people into a new future and must confront a challenger from his country's past.",
    rating: '7.3',
    price: 400,
  },
  {
    id: '9',
    title: 'Captain America: Civil War',
    year: '2016',
    genre: 'Action, Adventure, Sci-Fi',
    poster: 'https://m.media-amazon.com/images/M/MV5BMjQ0MTgyNjAxMV5BMl5BanBnXkFtZTgwNjUzMDkyNDE@._V1_.jpg',
    trailer: 'https://www.youtube.com/embed/dKrVegVI0Us',
    plot: "Political involvement in the Avengers' affairs causes a rift between Captain America and Iron Man.",
    rating: '7.8',
    price: 400,
  },
  {
    id: '10',
    title: 'Joker',
    year: '2019',
    genre: 'Crime, Drama, Thriller',
    poster: 'https://m.media-amazon.com/images/M/MV5BYTRiYWNhZWItY2ZiMC00ZGRhLTg3NWQtM2Y5ZWRiMjE2Y2Q3XkEyXkFqcGc@._V1_.jpg',
    trailer: 'https://www.youtube.com/embed/zAGVQLHvwOY',
    plot: "A mentally troubled stand-up comedian embarks on a downward spiral that leads to the creation of an iconic villain.",
    rating: '8.4',
    price: 400,
  },
  {
    id: '11',
    title: 'Thor: Ragnarok',
    year: '2017',
    genre: 'Action, Adventure, Comedy',
    poster: 'https://m.media-amazon.com/images/M/MV5BMjMwNDhmMTktY2Y5MC00ZGFkLWFmNTktY2ZiMjE2ZGRiMjQ1XkEyXkFqcGc@._V1_.jpg',
    trailer: 'https://www.youtube.com/embed/ue80QwXMRHg',
    plot: "Thor is imprisoned on the other side of the universe and finds himself in a race against time to get back to Asgard to stop Hela, the goddess of death.",
    rating: '7.9',
    price: 400,
  },
  {
    id: '12',
    title: 'Guardians of the Galaxy',
    year: '2014',
    genre: 'Action, Adventure, Comedy',
    poster: 'https://m.media-amazon.com/images/M/MV5BMTAwMjU1OTUtZGU5Ni00M2Y1LWFhNTQtYjZkMmZiNmEyZmMyXkEyXkFqcGc@._V1_.jpg',
    trailer: 'https://www.youtube.com/embed/dWycAg7Tu2k',
    plot: "A group of intergalactic criminals must pull together to stop a fanatical warrior with plans to purge the universe.",
    rating: '8.0',
    price: 400,
  },
]

export { seedData as default, theatres, dayShifts, availableDates }
