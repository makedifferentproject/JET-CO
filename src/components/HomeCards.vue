<template>
  <div class="flex q-gutter-md justify-center">
    <router-link :to="{ name: 'empty_legs' }">
      <home-cards-item
        :title="$t('title.empty_legs')"
        imageName="trefle-yellow.svg"
      ></home-cards-item>
    </router-link>

    <home-cards-item
      :title="$t('title.about_us')"
      imageName="info.svg"
      @click="onClickAboutUs"
    ></home-cards-item>

    <router-link :to="{ name: 'companies_list' }">
    <home-cards-item
      :title="$t('companies')"
      imageName="flight_details_yellow.svg"
      styleImage="max-width:35px"
    ></home-cards-item>
    </router-link>
  </div>
</template>

<script>
import { openURL } from 'quasar'
import HomeCardsItem from 'components/HomeCardsItem'
export default {
  name: 'HomeCards',
  components: {
    HomeCardsItem
  },
  methods: {
    onClickAboutUs () {
      // window.open('https://news.jetandco.com', '_system')
      openURL('https://news.jetandco.com')
    }
  }
}
</script>
