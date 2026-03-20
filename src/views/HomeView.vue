<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" md="8">
        <v-card class="text-center" elevation="3">
          <v-card-title class="text-h4 primary--text py-6">
            Добро пожаловать!
          </v-card-title>
          
          <v-card-text>
            <v-icon size="64" color="primary">mdi-movie-open</v-icon>
            <p class="text-h6 mt-4">
              Здесь вы можете отслеживать просмотренные фильмы
            </p>
            <p class="text-body-1 mt-2">
            </p>
          </v-card-text>
          
          <v-card-actions class="justify-center pb-6">
            <v-btn color="primary" to="/movies" large>
              <v-icon left>mdi-movie</v-icon>
              Перейти к фильмам
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  name: 'HomeView'
}
</script>