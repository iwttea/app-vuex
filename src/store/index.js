import { createStore } from 'vuex'

export default createStore({
  state: {
    movies: [
      {
        id: 1,
        title: 'Зеленая миля',
        year: 1999,
        rating: 8.9,
        director: 'Фрэнк Дарабонт',
        cast: 'Том Хэнкс, Майкл Кларк Дункан',
        description: 'Пол Эджкомб — начальник блока смертников в тюрьме «Холодная гора», каждый из узников которого однажды проходит по «зеленой миле». Судьба сводит его с необычным заключенным — огромным чернокожим по имени Джон Коффи, обладающим мистическим даром исцелять людей.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRk270sosTczmlai3laOSxFrdtY1bMArLlWgxyRHIbgHretjQDgXcTaXRMyruf24gR-70NWSuwTBumU9QfnzhCFyCDULvm_SObAZOE5qQ&s=10',
        genres: ['Драма', 'Фэнтези', 'Криминал'],
        isFavorite: false
      },
      {
        id: 2,
        title: 'Побег из Шоушенка',
        year: 1994,
        rating: 9.0,
        director: 'Фрэнк Дарабонт',
        cast: 'Тим Роббинс, Морган Фриман',
        description: 'Энди Дюфрейн — успешный банкир, которого обвиняют в убийстве собственной жены. Его приговаривают к пожизненному заключению в тюрьме Шоушенк. Здесь он знакомится с Эллисом Бойдом «Редом» Реддингом, который помогает ему адаптироваться к новой жизни.',
        image: 'https://avatars.mds.yandex.net/get-ott/1672343/2a0000016b03d1f5365474a90d26998e2a9f/672x378',
        genres: ['Драма', 'Криминал'],
        isFavorite: false
      },
      {
        id: 3,
        title: 'Форрест Гамп',
        year: 1994,
        rating: 8.8,
        director: 'Роберт Земекис',
        cast: 'Том Хэнкс, Робин Райт',
        description: 'Форрест Гамп — человек с низким IQ, но добрым сердцем. История его жизни охватывает несколько десятилетий американской истории. Он становится звездой американского футбола, героем войны во Вьетнаме, миллиардером.',
        image: 'https://static.tildacdn.com/tild3363-3535-4365-b438-623161393137/PAR-IN-001-A0069-P70.jpeg',
        genres: ['Драма', 'Комедия', 'История'],
        isFavorite: false
      },
      {
        id: 4,
        title: 'Начало',
        year: 2010,
        rating: 8.7,
        director: 'Кристофер Нолан',
        cast: 'Леонардо ДиКаприо, Джозеф Гордон-Левитт',
        description: 'Кобб — талантливый вор, лучший из лучших в опасном искусстве извлечения: он крадет ценные секреты из глубин подсознания во время сна. Его редкий талант сделал его ценным игроком в привычном к предательству мире промышленного шпионажа.',
        image: 'https://sun1-26.userapi.com/2oifYgFeEX2cv-KyAWqP57DtvP9Gl5KrSgB5OQ/JkWXV5QHOMY.jpg',
        genres: ['Фантастика', 'Боевик', 'Драма'],
        isFavorite: false
      },
      {
        id: 5,
        title: 'Матрица',
        year: 1999,
        rating: 8.7,
        director: 'Лана Вачовски, Лилли Вачовски',
        cast: 'Киану Ривз, Лоренс Фишборн',
        description: 'Жизнь Томаса Андерсона разделена на две части: днем он — самый обычный офисный работник, получающий нагоняи от начальника, а ночью превращается в хакера по имени Нео.',
        image: 'https://img.championat.com/news/big/z/z/obzor-matrica-4-voskreshenie_1639587558419925185.jpg',
        genres: ['Фантастика', 'Боевик'],
        isFavorite: false
      },
      {
        id: 6,
        title: 'Темный рыцарь',
        year: 2008,
        rating: 9.0,
        director: 'Кристофер Нолан',
        cast: 'Кристиан Бэйл, Хит Леджер',
        description: 'Бэтмен под руководством лейтенанта Джима Гордона и окружного прокурора Харви Дента намерен очистить улицы Готэма от преступности. Их сотрудничество оказывается эффективным, но скоро они столкнутся с хаосом, созданным безжалостным гением по имени Джокер.',
        image: 'https://static.okko.tv/images/v4/87bd8154-1f83-4c22-adcb-74ab0eafa07a?scale=1&quality=80',
        genres: ['Боевик', 'Драма', 'Криминал'],
        isFavorite: false
      }
    ],
    searchQuery: '',
    selectedGenre: '',
    sortBy: 'rating'
  },
  
  getters: {
    filteredMovies: (state) => {
      let movies = [...state.movies]
      
      // Фильтрация по поиску
      if (state.searchQuery) {
        movies = movies.filter(movie => 
          movie.title.toLowerCase().includes(state.searchQuery.toLowerCase())
        )
      }
      
      // Фильтрация по жанру
      if (state.selectedGenre) {
        movies = movies.filter(movie => 
          movie.genres.includes(state.selectedGenre)
        )
      }
      
      // Сортировка
      if (state.sortBy === 'rating') {
        movies.sort((a, b) => b.rating - a.rating)
      } else if (state.sortBy === 'year') {
        movies.sort((a, b) => b.year - a.year)
      } else if (state.sortBy === 'title') {
        movies.sort((a, b) => a.title.localeCompare(b.title))
      }
      
      return movies
    },
    
    allGenres: (state) => {
      const genres = new Set()
      state.movies.forEach(movie => {
        movie.genres.forEach(genre => genres.add(genre))
      })
      return Array.from(genres).sort()
    },
    
    favoriteMovies: (state) => {
      return state.movies.filter(movie => movie.isFavorite)
    },
    
    favoriteCount: (state) => {
      return state.movies.filter(movie => movie.isFavorite).length
    },
    
    stats: (state) => {
      const totalMovies = state.movies.length
      const averageRating = state.movies.reduce((sum, movie) => sum + movie.rating, 0) / totalMovies
      const favoriteCount = state.movies.filter(m => m.isFavorite).length
      
      return {
        totalMovies,
        averageRating: averageRating.toFixed(1),
        favoriteCount
      }
    }
  },
  
  mutations: {
    TOGGLE_FAVORITE(state, movieId) {
      const movie = state.movies.find(m => m.id === movieId)
      if (movie) {
        movie.isFavorite = !movie.isFavorite
      }
    },
    
    SET_SEARCH_QUERY(state, query) {
      state.searchQuery = query
    },
    
    SET_SELECTED_GENRE(state, genre) {
      state.selectedGenre = genre
    },
    
    SET_SORT_BY(state, sortBy) {
      state.sortBy = sortBy
    }
  },
  
  actions: {
    toggleFavorite({ commit }, movieId) {
      commit('TOGGLE_FAVORITE', movieId)
    },
    
    setSearchQuery({ commit }, query) {
      commit('SET_SEARCH_QUERY', query)
    },
    
    setSelectedGenre({ commit }, genre) {
      commit('SET_SELECTED_GENRE', genre)
    },
    
    setSortBy({ commit }, sortBy) {
      commit('SET_SORT_BY', sortBy)
    }
  }
})