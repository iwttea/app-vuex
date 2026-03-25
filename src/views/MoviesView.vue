<template>
  <div>
    <h2 class="text-h4 mb-4">Все фильмы</h2>
    
    <v-card class="mb-6" elevation="2">
      <v-card-text>
        <v-row align="center">
          <v-col cols="12" md="4">
            <v-text-field
              v-model="searchQuery"
              label="Поиск фильмов"
              prepend-inner-icon="mdi-magnify"
              clearable
              hide-details
            />
          </v-col>
          
          <v-col cols="12" md="3">
            <v-select
              v-model="selectedGenre"
              :items="genres"
              label="Жанр"
              clearable
              hide-details
            />
          </v-col>
          
          <v-col cols="12" md="3">
            <v-select
              v-model="sortBy"
              :items="sortOptions"
              label="Сортировать по"
              hide-details
            />
          </v-col>
          
          <v-col cols="12" md="2" class="text-right">
            <v-chip color="primary" outlined>
              Найдено: {{ filteredMovies.length }}
            </v-chip>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>
    
    <v-row>
      <v-col v-for="movie in filteredMovies" :key="movie.id" cols="12" sm="6" md="4" lg="3">
        <movie-card :movie="movie" />
      </v-col>
    </v-row>
    
    <v-alert v-if="filteredMovies.length === 0" type="info" class="mt-4">
      Фильмы не найдены.
    </v-alert>
  </div>
</template>

<script>
import { computed } from 'vue'
import { useStore } from 'vuex'
import MovieCard from '../components/MovieCard.vue'

export default {
  name: 'MoviesView',
  components: {
    MovieCard
  },
  setup() {
    const store = useStore()
    
    const searchQuery = computed({
      get: () => store.state.searchQuery,
      set: (value) => store.dispatch('setSearchQuery', value)
    })
    
    const selectedGenre = computed({
      get: () => store.state.selectedGenre,
      set: (value) => store.dispatch('setSelectedGenre', value)
    })
    
    const sortBy = computed({
      get: () => store.state.sortBy,
      set: (value) => store.dispatch('setSortBy', value)
    })
    
    const filteredMovies = computed(() => store.getters.filteredMovies)
    const genres = computed(() => store.getters.allGenres)
    
    const sortOptions = [
      { title: 'По рейтингу', value: 'rating' },
      { title: 'По году', value: 'year' },
      { title: 'По названию', value: 'title' }
    ]
    
    return {
      searchQuery,
      selectedGenre,
      sortBy,
      filteredMovies,
      genres,
      sortOptions
    }
  }
}
</script>