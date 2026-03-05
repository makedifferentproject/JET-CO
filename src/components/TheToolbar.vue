<template>
  <q-header
    class="bg-transparent"
    :reveal="$q.platform.is.mobile"
  >
    <q-toolbar id="jc-toolbar">

      <the-toolbar-go-back-button v-if="$route.meta && $route.meta.showNavGoBackButton" />

      <q-toolbar-title
        @click="$router.push('/')"
        class="cursor-pointer row items-center"
        shrink
      >
        <q-img
          src="/statics/logo/white_logo.png"
          class="jc-logo gt-sm"
        />
        <q-img
          src="/statics/logo/black_logo.png"
          class="jc-logo lt-md"
        />
      </q-toolbar-title>
      <q-tabs
        align="center"
        class="col gt-sm"
        indicator-color="transparent"
      >
        <the-toolbar-nav-item
          :to="{name: 'empty_legs'}"
          :label="$t('title.empty_legs')"
        ></the-toolbar-nav-item>
        <the-toolbar-nav-item
          :to="{name: 'homepage'}"
          :label="$t('searchAFlight')"
        ></the-toolbar-nav-item>
        <the-toolbar-nav-item
          :to="{name: 'map_companies'}"
          :label="$t('companies')"
        ></the-toolbar-nav-item>
        <the-toolbar-nav-item
          :externalUrl="$store.state.urlAboutUs"
          :label="$t('title.about_us')"
        ></the-toolbar-nav-item>
        <the-toolbar-nav-item
          :to="{name: 'user_profile'}"
          :label="$t('myAccount')"
          v-if="!isAuthenticated"
        ></the-toolbar-nav-item>
        <q-btn-dropdown
          v-else
          stretch
          flat
        >
          <template #label>
            <div
              class="ltsp-sm"
              style="font-size:11px"
            >{{$t('myAccount')}}</div>
          </template>
          <q-list dense>
            <the-navigation-btn-dropdown-item
              :to="{name: 'user_profile'}"
              icon="img:/statics/account.svg"
              :label="$t('myAccount')"
            />
            <the-navigation-btn-dropdown-item
              :to="{name: 'user_reservations'}"
              icon="img:/statics/reservation.svg"
              :label="$t('myReservations')"
            />
            <the-navigation-btn-dropdown-item
              :to="{name: 'user_favorites'}"
              icon="img:/statics/favorite.svg"
              :label="$t('myFavorites')"
            />

          </q-list>
        </q-btn-dropdown>
      </q-tabs>
      <q-space></q-space>
      <the-toolbar-select-locale-btn></the-toolbar-select-locale-btn>
      <the-toolbar-money-select v-if="$store.state.currency.exchangeRates" />
      <!-- <div v-show="$store.state.user.details.token !== null">
        <the-toolbar-logout-btn></the-toolbar-logout-btn>
      </div> -->
    </q-toolbar>
  </q-header>
</template>

<script>
import TheNavigationBtnDropdownItem from 'components/TheNavigationBtnDropdownItem'
import TheToolbarGoBackButton from 'components/TheToolbarGoBackButton'
import TheToolbarMoneySelect from 'components/TheToolbarMoneySelect'
import TheToolbarNavItem from 'components/TheToolbarNavItem'
import TheToolbarSelectLocaleBtn from 'components/TheToolbarSelectLocaleBtn'

export default {
  name: 'TheToolbar',
  components: {
    TheNavigationBtnDropdownItem,
    TheToolbarGoBackButton,
    TheToolbarMoneySelect,
    TheToolbarNavItem,
    TheToolbarSelectLocaleBtn
  },
  computed: {
    leftDrawerOpen: {
      get () {
        return this.$store.state.navigation.leftDrawerOpen
      },
      set (value) {
        this.$store.commit('mutate', {
          property: 'navigation.leftDrawerOpen',
          value: value
        }, {
          root: true
        })
      }
    },
    isAuthenticated () {
      return this.$store.state.user.details.token !== null
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';

#jc-toolbar {
  background: $jc-black;
  // margin-bottom: 20px;
  color: #fff;

  @media screen and (max-width: $breakpoint-sm) {
    background: #F9F9F9;
  }

  .jc-logo {
    width: 100px;

    &.gt-sm {
      width: 150px;
    }
  }
}
</style>
