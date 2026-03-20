<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" md="8">
        <v-card elevation="3">
          <v-img
            :src="movie.image"
            height="400"
            cover
          >
            <v-btn
              absolute
              top
              left
              fab
              dark
              small
              @click="$router.back()"
              class="ma-4">
              <v-icon>mdi-arrow-left</v-icon>
            </v-btn>
          </v-img>
          
          <v-card-title class="text-h4">
            {{ movie.title }}
          </v-card-title>
          
          <v-card-subtitle class="text-h6">
            <v-chip small color="primary" class="mr-2">
              <v-icon left small>mdi-calendar</v-icon>
              {{ movie.year }}
            </v-chip>
            <v-chip small color="secondary">
              <v-icon left small>mdi-star</v-icon>
              {{ movie.rating }}
            </v-chip>
          </v-card-subtitle>
          
          <v-card-text>
            <p class="text-body-1">
              {{ movie.description }}
            </p>
            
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
              Назад к списку
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  name: 'MovieView',
  data() {
    return {
      movies: {
        1: {
          id: 1,
          title: 'Зелёная миля',
          year: 1999,
          rating: 8.9,
          image: 'https://sun1-29.userapi.com/qoqpZvQeWkfNhX2iPuRg3KX4r2oyK0bWJ3RhEQ/3XF1SEA5FUM.jpg',
          description: 'Обвиненный в страшном преступлении, Джон Коффи оказывается в блоке смертников тюрьмы «Холодная гора». Вновь прибывший обладал поразительным ростом и был пугающе спокоен, что, впрочем, никак не влияло на отношение к нему начальника блока Пола Эджкомба, привыкшего исполнять приговор.',
          director: 'Фрэнк Дарабонт',
          cast: 'Том Хэнкс, Майкл Кларк Дункан, Дэвид Морс'
        },
        2: {
          id: 2,
          title: 'Побег из Шоушенка',
          year: 1994,
          rating: 9.0,
          image: 'https://pic.rtbcdn.ru/video/2026-01-04/c6/01/c601faf131ad2cd84941a9efc1cc8918.jpg?size=l',
          description: 'Бухгалтер Энди Дюфрейн обвинён в убийстве собственной жены и её любовника. Оказавшись в тюрьме под названием Шоушенк, он сталкивается с жестокостью и беззаконием, царящими по обе стороны решётки. Каждый, кто попадает в эти стены, становится их рабом до конца жизни. Но Энди, обладающий живым умом и доброй душой, находит подход как к заключённым, так и к охранникам, добиваясь их особого к себе расположения.',
          director: 'Фрэнк Дарабонт',
          cast: 'Тим Роббинс, Морган Фриман, Боб Гантон'
        },
        3: {
          id: 3,
          title: 'Форрест Гамп',
          year: 1994,
          rating: 8.8,
          image: 'https://static.tildacdn.com/tild3363-3535-4365-b438-623161393137/PAR-IN-001-A0069-P70.jpeg',
          description: 'От лица главного героя Форреста Гампа, слабоумного безобидного человека с благородным и открытым сердцем, рассказывается история его необыкновенной жизни. Фантастическим образом превращается он в известного футболиста, героя войны, преуспевающего бизнесмена. Он становится миллиардером, но остается таким же бесхитростным, глупым и добрым. Форреста ждет постоянный успех во всем, а он любит девочку, с которой дружил в детстве, но взаимность приходит слишком поздно.',
          director: 'Роберт Земекис',
          cast: 'Том Хэнкс, Робин Райт, Гэри Синиз'
        }

      }
    }
  },
  computed: {
    movie() {
      return this.movies[this.$route.params.id] || {
        title: 'Фильм не найден',
        year: 'N/A',
        rating: 'N/A',
        image: 'https://via.placeholder.com/400x300?text=No+Image',
        description: 'Информация о фильме отсутствует',
        director: 'Неизвестен',
        cast: 'Неизвестны'
      }
    }


  }

}
</script>