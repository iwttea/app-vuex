<template>
  <v-container v-if="movie">
    <v-row justify="center">
      <v-col cols="12" md="10">
        <v-card elevation="3">
          <v-img
            :src="movie.image"
            height="500"
            cover
            class="align-end"
          >
            <v-btn
              absolute
              top
              left
              fab
              dark
              small
              @click="$router.back()"
              class="ma-4"
            >
              <v-icon>mdi-arrow-left</v-icon>
            </v-btn>
            
            <v-btn
              absolute
              top
              right
              fab
              :color="movie.isFavorite ? 'error' : 'white'"
              dark
              small
              @click="toggleFavorite"
              class="ma-4"
            >
              <v-icon>{{ movie.isFavorite ? 'mdi-heart' : 'mdi-heart-outline' }}</v-icon>
            </v-btn>
          </v-img>
          
          <v-card-title class="text-h3">
            {{ movie.title }}
            <v-chip class="ml-3" color="primary" large>
              <v-icon left>mdi-star</v-icon>
              {{ movie.rating }}
            </v-chip>
          </v-card-title>
          
          <v-card-subtitle class="text-h6">
            <v-chip class="mr-2">
              <v-icon left small>mdi-calendar</v-icon>
              {{ movie.year }}
            </v-chip>
            
            <v-chip
              v-for="genre in movie.genres"
              :key="genre"
              class="mr-2"
              outlined
            >
              {{ genre }}
            </v-chip>
          </v-card-subtitle>
          
          <v-card-text>
            <p class="text-body-1">{{ movie.description }}</p>
            
            <v-divider class="my-4"></v-divider>
            
            <v-list>
              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="primary">mdi-director</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>Режиссёр</v-list-item-title>
                  <v-list-item-subtitle>{{ movie.director }}</v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
              
              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="primary">mdi-actor</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>В ролях</v-list-item-title>
                  <v-list-item-subtitle>{{ movie.cast }}</v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
            </v-list>
          </v-card-text>
          
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn color="primary" @click="$router.back()">
              <v-icon left>mdi-arrow-left</v-icon>
              Назад
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import { computed } from 'vue'
import { useStore } from 'vuex'
import { useRoute } from 'vue-router'

export default {
  name: 'MovieView',
  setup() {
    const store = useStore()
    const route = useRoute()
    
    const movie = computed(() => {
      return store.state.movies.find(m => m.id === parseInt(route.params.id))
    })
    
    const toggleFavorite = () => {
      store.dispatch('toggleFavorite', movie.value.id)
    }
    
    return {
      movie,
      toggleFavorite
    }
  }
}
</script>