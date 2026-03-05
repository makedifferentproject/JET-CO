<template>
  <q-page class="page">
    <!-- content -->
    <div class="row justify-center">
      <div class="col-12 q-px-sm">
        <base-title
          icon="img:/statics/favorite.svg"
          :title=" $t('myFavorites')"
          class="q-mb-lg q-mt-md"
        />

        <transition-group
          tag="div"
          class="relative-position"
          appear
          name="list-complete"
          v-if="favorites.length > 0"
        >
          <div
            v-for="favorite in favorites"
            :key="favorite['@id']"
            class="list-complete-item"
          >
            <my-favorite-item
              :favorite="favorite"
              class="col-12 list-complete-item"
            ></my-favorite-item>
          </div>
        </transition-group>
        <base-banner-fallback
          v-else
          :label="$t('label.no_favorites')"
        >
          <template #action>
            <q-btn
              color="jc-black"
              text-color="jc-yellow"
              :label="$t('searchAFlight')"
              :to="{ name: 'homepage' }"
            />
          </template>
        </base-banner-fallback>
      </div>
    </div>
  </q-page>
</template>

<script>
import BaseBannerFallback from 'components/BaseBannerFallback'
import BaseTitle from 'components/BaseTitle'
import MyFavoriteItem from 'components/MyFavoriteItem'
import { Notify } from 'quasar'
import { i18n } from 'boot/i18n'

export default {
  name: 'PageUserFavorites',
  preFetch ({ store, redirect, currentRoute }) {
    if (!store.getters['user/isAuthenticated']) {
      store.commit('mutate', {
        property: 'routePending',
        value: currentRoute
      })
      Notify.create({
        message: i18n.t('notify.you_must_be_authenticated')
      })
      redirect('/user/authenticate')
    }
    return store.dispatch('fetchItems', {
      url: '/api/flight_searches?isFavorite=true&pagination=false&order[id]=desc',
      commits: {
        'favorite.all': 'hydra:member'
      }
    }, {
      root: true
    })
  },

  computed: {
    favorites () {
      return this.$store.state.favorite.all
    }
  },
  components: {
    BaseBannerFallback,
    BaseTitle,
    MyFavoriteItem
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.page {
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
}
</style>
