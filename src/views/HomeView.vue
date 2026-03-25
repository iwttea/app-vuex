<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" md="10">
        <v-card class="text-center" elevation="3">
          <v-card-title class="text-h3 py-8 primary--text">
            Добро пожаловать в Кинотеку!
          </v-card-title>
          
          <v-card-text>
            
            <p class="text-h5 mt-4">
              Ваша персональная коллекция любимых фильмов
            </p>
          </v-card-text>
          
          <v-row class="pa-8">
            <v-col cols="12" md="4">
              <v-card flat>
                <v-card-text>
                  <v-icon size="48" color="primary">mdi-movie</v-icon>
                  <div class="text-h4 mt-2">{{ stats.totalMovies }}</div>
                  <div class="text-subtitle-1">Всего фильмов</div>
                </v-card-text>
              </v-card>
            </v-col>
            
            <v-col cols="12" md="4">
              <v-card flat>
                <v-card-text>
                  <v-icon size="48" color="primary">mdi-star</v-icon>
                  <div class="text-h4 mt-2">{{ stats.averageRating }}</div>
                  <div class="text-subtitle-1">Средний рейтинг</div>
                </v-card-text>
              </v-card>
            </v-col>
            
            <v-col cols="12" md="4">
              <v-card flat>
                <v-card-text>
                  <v-icon size="48" color="primary">mdi-heart</v-icon>
                  <div class="text-h4 mt-2">{{ stats.favoriteCount }}</div>
                  <div class="text-subtitle-1">В избранном</div>
                </v-card-text>
              </v-card>
            </v-col>
          </v-row>
          
          <v-card-actions class="justify-center pb-8">
            <v-btn color="primary" to="/movies" size="large">
              <v-icon left>mdi-movie</v-icon>
              Смотреть все фильмы
            </v-btn>
          </v-card-actions>
        </v-card>
        
        <v-card class="mt-8" elevation="2">
          <v-card-title class="text-h5">Популярные фильмы</v-card-title>
          <v-card-text>
            <v-row>
              <v-col v-for="movie in topMovies" :key="movie.id" cols="12" sm="6" md="4">
                <movie-card :movie="movie" />
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import { computed } from 'vue'
import { useStore } from 'vuex'
import MovieCard from '../components/MovieCard.vue'

export default {
  name: 'HomeView',
  components: {
    MovieCard
  },
  setup() {
    const store = useStore()
    
    const stats = computed(() => store.getters.stats)
    const topMovies = computed(() => {
      return [...store.state.movies]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 3)
    })
    
    return {
      stats,
      topMovies
    }
  }
}
</script>