<template>
  <transition
    appear
    enter-active-class="animated fadeInUp"
    leave-active-class="animated fadeOut"
  >
    <div
      class="relative-position wrapper"
    >
      <q-separator color="grey-5" />

      <div
        class="q-px-md q-py-sm row items-center cursor-pointer"
        v-ripple
        @click="showCompany"
      >
        <div
          class="col-12 col-sm-7 flex items-center no-wrap justify-between q-px-md logoNameWrapper"
        >
          <img
            v-if="company.logo"
            v-lazy="$store.state.baseAssetUrl + company.logo.imageName"
            :alt="company.name"
            :srcset="getSrcset(company.logo)"
            class="logo"
          />

          <div
            class="text-weight-bold text-uppercase text-right companyName"
          >
            {{ company.name }}
          </div>
        </div>

        <div
          class="col-12 col-sm-5 row justify-between no-wrap items-center locationWrapper"
        >
          <div class="flex items-center q-gutter-x-sm no-wrap">
            <div
              class="gt-xs separator"
              v-if="company.country"
            />
            <q-avatar
              :size="flagSize"
              v-if="company.country"
            >
              <img
                :src="
                  $store.state.baseApiUrl +
                    '/static/flags/1x1/' +
                    company.country.code.toLowerCase() +
                    '.svg'
                "
                alt="flag"
              />
            </q-avatar>

            <div
              v-if="company.country || company.city"
              class="text-uppercase countryName"
              v-html="locationLabel"
            >
            </div>
          </div>
          <div class="iconWrapper">
            <q-btn
              icon="search"
              round
              flat
              size="md"
              @click.stop="showCompany"
            />
          </div>
        </div>
      </div>
      <!-- <q-separator color="grey-5" /> -->
    </div>
  </transition>
</template>

<script>
// import { openURL } from 'quasar'
import srcsetMixin from 'mixins/srcsetMixin'
export default {
  name: 'CompanyListItem',
  props: {
    company: {
      type: Object,
      required: true
    }
  },
  computed: {
    flagSize () {
      return this.$q.screen.gt.xs ? '32px' : '20px'
    },
    countryLabel () {
      return '<span class="text-weight-bold">' + this.$transFromApi(this.company.country, 'name') + '</span>'
    },
    locationLabel () {
      if (this.company.country && this.company.city) {
        return this.countryLabel + ', ' + this.company.city
      }
      return this.company.country ? this.countryLabel : this.company.city
    }
  },
  mixins: [
    srcsetMixin
  ],
  methods: {
    showCompany () {
      let route = {
        name: 'company_show',
        params: { slug: this.company.slug, id: this.company.id }
      }
      // if (this.$q.platform.is.capacitor) {
      this.$router.push(route)
      // } else {
      //   let url = this.$router.resolve(route)
      //   // console.log('url', process.env.MY_APP, url)
      //   openURL(process.env.MY_APP + url.href.replace(/^\//, ''))
      // }
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.wrapper {
  letter-spacing: 1px;
  font-size: 16px;

  @media screen and (max-width: $breakpoint-md) {
    font-size: 14px;
  }

  @media screen and (max-width: $breakpoint-sm) {
    font-size: 13px;
  }
}

.logoNameWrapper {
  .logo {
    max-height: 60px;
    max-width: 170px;
    margin-right: 40px;
  }

  @media screen and (max-width: $breakpoint-xs) {
    // justify-content space-between
    flex-direction: column;
    justify-content: center;
    align-items: center;

    .companyName {
      text-align: right;
      margin-top: 8px;
    }

    .logo {
      max-width: 150px;
      // margin-right 10px
      margin-right: 0;
    }
  }
}

.countryName, .city {
  color: #444444;

  @media screen and (max-width: $breakpoint-xs) {
    color: #989898;
  }
}

.locationWrapper {
  justify-content: space-between;

  @media screen and (max-width: $breakpoint-xs) {
    justify-content: center;
  }
}

.separator {
  width: 1px;
  height: 34px;
  background: #C4C4C4;
  margin-right: 10px;
}

.iconWrapper {
  @media screen and (max-width: $breakpoint-xs) {
    position: absolute;
    top: 5px;
    right: 5px;
  }
}
</style>
