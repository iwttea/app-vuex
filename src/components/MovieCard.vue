<template>
  <v-card
    :to="`/movie/${movie.id}`"
    class="movie-card"
    elevation="3"
    hover
  >
    <v-img
      :src="movie.image"
      height="300"
      cover
      class="align-end"
    >
      <v-btn
        absolute
        top
        right
        fab
        x-small
        :color="movie.isFavorite ? 'error' : 'white'"
        dark
        @click.stop="toggleFavorite"
        class="ma-2"
      >
        <v-icon small>{{ movie.isFavorite ? 'mdi-heart' : 'mdi-heart-outline' }}</v-icon>
      </v-btn>
      
      <v-card-title class="text-white" style="background: linear-gradient(to top, rgba(0,0,0,0.8), transparent)">
        {{ movie.title }}
      </v-card-title>
    </v-img>
    
    <v-card-text>
      <div class="d-flex justify-space-between align-center mb-2">
        <v-chip small color="primary">
          <v-icon left small>mdi-calendar</v-icon>
          {{ movie.year }}
        </v-chip>
        <v-chip small color="warning">
          <v-icon left small>mdi-star</v-icon>
          {{ movie.rating }}
        </v-chip>
      </div>
      
      <div class="d-flex flex-wrap">
        <v-chip
          v-for="genre in movie.genres.slice(0, 2)"
          :key="genre"
          x-small
          outlined
          class="mr-1 mb-1"
        >
          {{ genre }}
        </v-chip>
      </div>
    </v-card-text>
  </v-card>
</template>

<script>
import { useStore } from 'vuex'

export default {
  name: 'MovieCard',
  props: {
    movie: {
      type: Object,
      required: true
    }
  },
  setup(props) {
    const store = useStore()
    
    const toggleFavorite = () => {
      store.dispatch('toggleFavorite', props.movie.id)
    }
    
    return {
      toggleFavorite
    }
  }
}
</script>

<style scoped>
.movie-card {
  transition: transform 0.2s, box-shadow 0.2s;
  cursor: pointer;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.movie-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 16px rgba(0,0,0,0.3);
}
</style>