<template>
  <v-app>
    <v-app-bar app color="primary" dark>
      <v-toolbar-title>
        <v-icon left>mdi-movie-open</v-icon>
        Просмотренные фильмы
      </v-toolbar-title>
      <v-spacer></v-spacer>
      <v-btn text to="/" exact>
        <v-icon left>mdi-home</v-icon>
        Главная
      </v-btn>
      <v-btn text to="/movies">
        <v-icon left>mdi-movie</v-icon>
        Фильмы
      </v-btn>
    </v-app-bar>
    
    <v-main>
      <v-container fluid>
        <router-view />
      </v-container>
    </v-main>
  </v-app>
</template>

<style>
body {
  margin: 0;
  font-family: 'Roboto', sans-serif;
}
</style>