<template>
  <q-page>
    <company-list-header />

    <map-tabs class="q-mx-auto" />

    <div class="wrapper">

      <div class="q-py-xl bg-white rounded shadow-1">

        <div class="row justify-center">
          <div class="col-12">

            <q-infinite-scroll
              @load="onLoad"
              ref="infiniteScroll"
              v-if="companies.length > 0"
            >
              <company-list-title class="gt-xs" />

              <company-list-item
                :company="company"
                v-for="company in companies"
                :key="company.id"
              />

              <template v-slot:loading>
                <div class="row justify-center q-my-md">
                  <q-spinner-dots
                    color="black"
                    size="40px"
                  ></q-spinner-dots>
                </div>
              </template>
            </q-infinite-scroll>

            <base-banner-fallback
              :label="$t('label.no_companies')"
              v-else
            ></base-banner-fallback>
          </div>
        </div>
      </div>

    </div>
  </q-page>
</template>

<script>
import scrollTopMixin from 'mixins/scrollTopMixin'
import CompanyListHeader from 'components/CompanyListHeader'
import CompanyListItem from 'components/CompanyListItem'
import CompanyListTitle from 'components/CompanyListTitle'
import MapTabs from 'components/MapTabs'

export default {
  name: 'PageCompanyList',
  components: {
    CompanyListHeader,
    CompanyListItem,
    CompanyListTitle,
    MapTabs
  },
  mixins: [
    scrollTopMixin
  ],
  preFetch ({ store }) {
    return store.dispatch('fetchItems', {
      url: store.getters['company/getUrlCompany'],
      commits: {
        'company.all': 'hydra:member',
        'company.view': 'hydra:view',
        'company.totalItems': 'hydra:totalItems'
      }
    })
  },
  meta () {
    return {
      title: this.title + this.$store.getters['meta/appendedTitle']
    }
  },
  data () {
    return {
      initCompanies: [],
      loading: false
    }
  },

  computed: {
    companies () {
      return this.$store.state.company.all
    },
    title () {
      return this.$t('companies')
    },
    urlCompany () {
      return this.$store.getters['company/getUrlCompany']
    }

  },
  created () {
    this.initialCompanies = this.$store.state.company.all
  },
  watch: {
    urlCompany () {
      this.onFilter()
    }
  },
  methods: {
    onFilter () {
      this.loading = true
      this.$store.dispatch('fetchItems', {
        url: this.urlCompany,
        commits: {
          'company.all': 'hydra:member',
          'company.view': 'hydra:view',
          'company.totalItems': 'hydra:totalItems'
        }
      })
        .then(() => {
          this.loading = false
        })
        .catch(() => {
          this.loading = false
        })
    },
    onLoad (index, done) {
      if (index >= 1) {
        if (this.$store.state.company.view['hydra:next']) {
          this.$store.dispatch('fetchItems', {
            url: this.$store.state.company.view['hydra:next'],
            commits: {
              'company.view': 'hydra:view'
            }
          })
            .then(r => {
              this.$store.commit('pushDataInArray', {
                arrayProperty: 'company.all',
                data: r.data['hydra:member']
              })
              done()
            })
            .catch(() => { })
        } else {
          this.$refs.infiniteScroll.stop()
        }
      }
    }
  }
}

</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.wrapper {
  max-width: 820px;
  margin-left: auto;
  margin-right: auto;
}
</style>
