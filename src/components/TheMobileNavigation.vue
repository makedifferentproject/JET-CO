<template>
  <q-tabs
    no-caps
    :active-color="activeColor"
    :indicator-color="indicatorColor"
    class="tabs"
    dense
  >
    <the-mobile-navigation-route-tab
      class="tab"
      nameIcon="search"
      :to="{name: 'homepage'}"
      :label="$t('searchAFlight')"
    />
    <the-mobile-navigation-route-tab
      class="tab"
      nameIcon="trefle"
      :to="{name: 'empty_legs'}"
      :label="$t('title.empty_legs')"
    />
    <the-mobile-navigation-route-tab
      class="tab"
      nameIcon="flight_details"
      :to="{name: 'map_companies'}"
      :label="$t('companies')"
    />

    <the-mobile-navigation-route-tab
      nameIcon="account"
      class="tab"
      :to="{name: 'user_profile'}"
      :label="$t('myAccount')"
      v-if="!isAuthenticated"
    />

    <q-btn-dropdown
      stretch
      auto-close
      flat
      stack
      icon="img:/statics/account.svg"
      :label="$t('myAccount')"
      no-caps
      class="btn"
      v-else
    >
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
</template>

<script>
import TheMobileNavigationRouteTab from 'components/TheMobileNavigationRouteTab'
import TheNavigationBtnDropdownItem from 'components/TheNavigationBtnDropdownItem'

export default {
  name: 'TheMobileNavigation',
  components: {
    TheMobileNavigationRouteTab,
    TheNavigationBtnDropdownItem
  },
  props: {
    activeColor: {
      type: String,
      default () {
        return 'white'
      }
    },
    indicatorColor: {
      type: String,
      default () {
        return 'white'
      }
    }
  },
  computed: {
    isAuthenticated () {
      return this.$store.getters['user/isAuthenticated']
    }
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';
:deep(.q-btn-dropdown__arrow) {
  display: none;
}

@media screen and (max-width: $breakpoint-xs) {
  :deep(.q-anchor--skip.q-btn__content > div), :deep(.q-tab__label), :deep(.q-btn__content .block) {
    display: none !important;
  }
}

.tabs {
  background: $jc-grey-light;
}

.btn {
  padding-left: 16px;
  padding-right: 16px;
}

@media screen and (max-width: 600px) {
  .tab, .btn {
    flex: 1 0 0%;
  }
}

.label {
  text-transform: none;

  @media screen and (max-width: 600px) {
    display: none;
  }
}
</style>
