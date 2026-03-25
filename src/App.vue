<template>
  <v-app>
    <v-app-bar app color="primary" dark>
      <v-app-bar-title>
        <v-icon left>mdi-movie-open</v-icon>
        Кинотека
      </v-app-bar-title>
      
      <v-spacer></v-spacer>
      
      <v-btn text to="/">
        <v-icon left>mdi-home</v-icon>
        Главная
      </v-btn>
      
      <v-btn text to="/movies">
        <v-icon left>mdi-movie</v-icon>
        Фильмы
      </v-btn>
      
      <v-btn text to="/favorites">
        <v-icon left>mdi-heart</v-icon>
        Избранное
        <v-badge
          v-if="favoriteCount > 0"
          color="error"
          :content="favoriteCount"
          inline
          class="ml-2"
        />
      </v-btn>
    </v-app-bar>
    
    <v-main>
      <v-container fluid>
        <router-view />
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import { computed } from 'vue'
import { useStore } from 'vuex'

export default {
  name: 'App',
  setup() {
    const store = useStore()
    const favoriteCount = computed(() => store.getters.favoriteCount)
    
    return {
      favoriteCount
    }
  }
}
</script>

<style>
body {
  margin: 0;
  font-family: 'Roboto', sans-serif;
}
</style>