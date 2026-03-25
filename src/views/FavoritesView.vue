<template>
  <div>
    <h2 class="text-h4 mb-4">
      <v-icon large>mdi-heart</v-icon>
      Избранное
    </h2>
    
    <v-alert v-if="favoriteMovies.length === 0" type="info" class="mt-4">
      У вас пока нет избранных фильмов. Добавьте фильмы в избранное, нажав на сердечко.
    </v-alert>
    
    <v-row v-else>
      <v-col v-for="movie in favoriteMovies" :key="movie.id" cols="12" sm="6" md="4" lg="3">
        <movie-card :movie="movie" />
      </v-col>
    </v-row>
  </div>
</template>

<script>
import { computed } from 'vue'
import { useStore } from 'vuex'
import MovieCard from '../components/MovieCard.vue'

export default {
  name: 'FavoritesView',
  components: {
    MovieCard
  },
  setup() {
    const store = useStore()
    const favoriteMovies = computed(() => store.getters.favoriteMovies)
    
    return {
      favoriteMovies
    }
  }
}
</script>