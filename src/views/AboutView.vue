<template>
  <div>
    <h2 class="text-h4 mb-4">Список фильмов</h2>
    
    <v-row>
      <v-col v-for="movie in movies" :key="movie.id" cols="12" sm="6" md="4">
        <v-card 
          :to="`/movie/${movie.id}`"
          class="mx-auto movie-card"
          elevation="3"
          hover>
          <v-img
            :src="movie.image"
            height="250"
            cover
            class="align-end">
            <v-card-title class="text-white" style="background: linear-gradient(to top, rgba(0,0,0,0.7), transparent)">
              {{ movie.title }}
            </v-card-title>
          </v-img>
          
          <v-card-text>
            <div class="d-flex justify-space-between align-center">
              <div>
                <v-chip small color="primary" class="mr-2">
                  <v-icon left small>mdi-calendar</v-icon>
                  {{ movie.year }}
                </v-chip>
                <v-chip small color="secondary">
                  <v-icon left small>mdi-star</v-icon>
                  {{ movie.rating }}
                </v-chip>
              </div>
              <v-icon color="primary">mdi-arrow-right</v-icon>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script>
export default {
  name: 'AboutView',
  data() {
    return {
      movies: [
        {
          id: 1,
          title: 'Зелёная миля',
          year: 1999,
          rating: 8.9,
          image: 'https://sun1-29.userapi.com/qoqpZvQeWkfNhX2iPuRg3KX4r2oyK0bWJ3RhEQ/3XF1SEA5FUM.jpg'
        },
        {
          id: 2,
          title: 'Побег из Шоушенка',
          year: 1994,
          rating: 9.0,
          image: 'https://pic.rtbcdn.ru/video/2026-01-04/c6/01/c601faf131ad2cd84941a9efc1cc8918.jpg?size=l'
        },
        {
          id: 3,
          title: 'Форрест Гамп',
          year: 1994,
          rating: 8.8,
          image: 'https://static.tildacdn.com/tild3363-3535-4365-b438-623161393137/PAR-IN-001-A0069-P70.jpeg'
        }
      ]
    }
  }
}
</script>

<style scoped>
.movie-card {
  transition: transform 0.2s;
  cursor: pointer;
}
.movie-card:hover {
  transform: translateY(-5px);
}
</style>