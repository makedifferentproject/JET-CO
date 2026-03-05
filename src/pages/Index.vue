<template>
  <q-page class="q-pa-xs items-center row q-mt-md">

    <div class="col-12 col-sm-10 offset-sm-1 col-md-10 offset-md-1 col-lg-8 offset-lg-2">
      <div class="row justify-center q-col-gutter-sm">
        <home-cards
          class="col-12 col-md-6 lt-md q-mt-lg cards"
        />
        <div
          class="col-12 col-md-6 capacitor-hide cordova-hide items-center marketing"

          v-if="!$q.platform.is.capacitor && !$q.platform.is.cordova"
        >
          <home-application-marketing :image="phoneImg" :altText="phoneImgAlt"></home-application-marketing>
        </div>

		<div class="col-12 col-md-6 col-lg-5">
        <!-- new-->
		<div class="row q-gutter-sm justify-center q-mt-md mainNavCharter">
      <div>
				<button @click.prevent="show1Now" tabindex="0" type="button" role="button" class="q-btn q-btn-item non-selectable no-outline q-px-sm ltsp-sm q-btn--standard q-btn--rectangle q-btn--rounded  q-btn--actionable q-hoverable q-btn--wrap q-btn--dense" style="align-items: center;">
          <q-img
            :src="require(`assets/vehicule/icon_charter.png`)"
            class="q-mt-lg q-mb-md"
            @load="imageRendered = true"
            style="width: 100px;"
            v-bind:style="show1 ? { 'background': 'radial-gradient(circle, rgb(255, 207, 0) 50%, transparent 50%)' } : {}"
          />
          <span class="q-focus-helper" tabindex="-1"></span><span class="q-btn col q-px-xs row q-anchor--skip"><span class="q-btn__content text-center col items-center q-anchor--skip justify-center row"><span class="block" style="font-size: 11px">Charter</span></span></span></button>
			</div>

      <div>
        <button @click.prevent="show3Now"   tabindex="0" type="button" role="button" class="q-btn q-btn-item non-selectable no-outline q-px-sm ltsp-sm q-btn--standard q-btn--rectangle q-btn--rounded q-btn--actionable q-hoverable q-btn--wrap q-btn--dense" style="align-items: center;">
        <q-img
          :src="require(`assets/vehicule/icon_airline_1.png`)"
          class="q-mt-lg q-mb-md"
          @load="imageRendered = true"
          style="width: 100px;"
          v-bind:style="show3 ? { 'background': 'radial-gradient(circle, rgb(255, 207, 0) 50%, transparent 50%)' } : {}"
        />
        <span class="q-focus-helper"></span><span class="q-btn col row q-px-xs q-anchor--skip"><span class="q-btn__content text-center col items-center q-anchor--skip justify-center row"><span class="block" style="font-size: 11px">Scheduled</span></span></span></button>
			</div>

			<div>
				<button @click.prevent="show2Now"  tabindex="0" type="button" role="button" class="q-btn q-btn-item non-selectable no-outline q-px-sm ltsp-sm q-btn--standard q-btn--rectangle q-btn--rounded q-btn--actionable q-hoverable  q-btn--dense" style="align-items: center;">
          <q-img
            :src="require(`assets/vehicule/icon_tour_1.png`)"
            class="q-mt-lg q-mb-md"
            @load="imageRendered = true"
            style="width: 100px;"
            v-bind:style="show2 ? { 'background': 'radial-gradient(circle, rgb(255, 207, 0) 50%, transparent 50%)' } : {}"
          />
          <span class="q-focus-helper" tabindex="-1"></span><span class="q-btn col q-px-xs row q-anchor--skip"><span class="q-btn__content text-center col items-center q-anchor--skip justify-center row"><span class="block" style="font-size: 11px">Tours</span></span></span>
        </button>
			</div>



		</div>

          <!-- CHARTER -->
          <div v-if="show1" class="row justify-center">
            <div
              class="col-12 formWrapper"

            >
              <live-quote-form-wrapper>
                <live-quote-form @submit="onSubmit" />
                <live-quote-submit-btn
                  @submit="onSubmit"
                  class="q-my-md text-center"
                />
              </live-quote-form-wrapper>
            </div>
          </div>
          <!-- TOUR -->
          <div v-if="show2" class="row justify-center">
            <div
              class="col-12 formWrapper"

            >
              <live-quote-form-wrapper-two>
                <live-quote-form-two @submit="onSubmitTwo" />
                <live-quote-submit-btn-two
                  @submit="onSubmitTwo"
                  class="q-my-md text-center"
                />
              </live-quote-form-wrapper-two>
            </div>
          </div>
          <!-- AIRLINE -->
          <div v-if="show3" class="row justify-center">
            <div
              class="col-12 formWrapper"

            >
              <live-quote-form-wrapper-three>
                <live-quote-form-three @submit="onSubmitThree" />
                <live-quote-submit-btn-three
                  @submit="onSubmitThree"
                  class="q-my-md text-center"
                />
              </live-quote-form-wrapper-three>
            </div>
          </div>

        </div>
      </div>
    </div>

    <div class="col-12 col-sm-10 offset-sm-1 col-md-10 offset-md-1 col-lg-8 offset-lg-2 q-p-md q-mt-xl" v-if="staticPageData">

      <h1 class="ltsp-sm text-center text-uppercase">{{ staticPageData.title }}</h1>

      <section class="jetco-banner-intro ai-summary">
        <p>
          {{ staticPageData.metaDescription }}
        </p>
      </section>

      <details style="border:none">
        <summary>{{$t("title.about_us_jet")}}</summary>
        <p v-html="staticPageData.description">
        </p>
      </details>

      <section class="faq-section q-mt-xl" v-if="faq">
        <h3>{{ $t("label.faq") }}</h3>

        <details v-for="qa in faq">
          <summary>{{ qa.q }}</summary>
          <p>{{ qa.a }}</p>
        </details>
      </section>


      <section class="homepage-bottom-seo q-mt-xl" v-if="bottomtext" v-html="bottomtext">
      </section>

    </div>

  </q-page>
</template>

<style>
</style>

<script>
import { date, useMeta } from 'quasar'
const { addToDate } = date
import queryString from 'query-string'
import { useStore } from 'vuex'

import { getCurrentInstance } from 'vue'

// import acceptCookieMixin from 'mixins/acceptCookieMixin'

import HomeApplicationMarketing from 'components/HomeApplicationMarketing'
import HomeCards from 'components/HomeCards'
import LiveQuoteFormWrapper from 'components/LiveQuoteFormWrapper'
import LiveQuoteForm from 'components/LiveQuoteForm.vue'
import LiveQuoteSubmitBtn from 'components/LiveQuoteSubmitBtn'

import LiveQuoteFormWrapperTwo from 'components/LiveQuoteFormWrapperTwo'
import LiveQuoteFormTwo from 'components/LiveQuoteFormTwo.vue'
import LiveQuoteSubmitBtnTwo from 'components/LiveQuoteSubmitBtnTwo'

import LiveQuoteFormWrapperThree from 'components/LiveQuoteFormWrapperThree'
import LiveQuoteFormThree from 'components/LiveQuoteFormThree.vue'
import LiveQuoteSubmitBtnThree from 'components/LiveQuoteSubmitBtnThree'

export default {
  name: 'PageIndex',
  data () {
    return {
      show1: true,
      show2: false,
      show3: false
    }
  },
  components: {
    HomeApplicationMarketing,
    HomeCards,
    LiveQuoteFormWrapper,
    LiveQuoteForm,
    LiveQuoteSubmitBtn,
    LiveQuoteFormWrapperTwo,
    LiveQuoteFormTwo,
    LiveQuoteSubmitBtnTwo,
    LiveQuoteFormWrapperThree,
    LiveQuoteFormThree,
    LiveQuoteSubmitBtnThree
  },
  mixins: [
    // acceptCookieMixin
  ],
  async preFetch ({ store }) {
    store.commit('flightSearch/resetSearch')

    store.commit('mutate', { property: 'flightSearch.searchParams.legs[0].airportStart', value: null })
    store.commit('mutate', { property: 'flightSearch.searchParams.legs[0].airportArrival', value: null })

    if(store.state.flightSearch.searchParams){
      let dateDeparture = store.state.flightSearch.searchParams.legs[0].dateLeg
      if (!dateDeparture) {
        store.commit('mutate', {
          property: 'flightSearch.searchParams.legs[0].dateLeg',
          value: addToDate(new Date(), { hours: 24 })
        })
        store.commit('mutate', {
          property: 'flightSearch.searchParams.dateSearch',
          value: addToDate(new Date(), { hours: 24 }).toISOString().slice(0,10)
        })
      }
    }

    // GET HOME PAGE SEO DATA
    await store.dispatch('fetchItems', {url: '/api/staticpages?slug=home'})
    .then(async r => {
      if(r.data.valid){
        // Load static page data
        store.commit('mutate', {property: 'staticPage', value: r.data})
      }
    }).catch(() => {})
  },
  setup(){
    const $store = useStore()
    const {proxy} = getCurrentInstance()
    useMeta(()=>{
      if(!$store.state.meta) return;

      const staticpage = $store.state.staticPage;
      if(!staticpage) return;

      let script = null;

      if(staticpage.data.faq){
        // Manage FAQ
        let questions = [];
        staticpage.data.faq.forEach(item=>{
          questions.push({
            "@type": "Question",
            "name": item.q,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": item.a,
            }
          });
        });

        let jsonld = {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": questions
        };

        script = {
          ldJson: {
            type: 'application/ld+json',
            innerHTML: JSON.stringify(jsonld)
          }
        }
      }

      return {
        title: staticpage.data.title || $store.state.meta.title + ' | ' + proxy.$t('meta.index.title'),
        script : script,
        meta: {
          description: {
            name: 'description',
            content: staticpage.data.metaDescription || proxy.$t('meta.index.description')
          }
        }
      }
    })
  },
  computed: {
    typeFlight () {
      return this.$store.state.flightSearch.currentTab
    },
    staticPageData(){
      return this.$store.state.staticPage?.data || null
    },
    phoneImg(){
      let image = "/img/appli-home-v2.25a5022d.png";
      if(this.staticPageData){
        if(this.staticPageData.image){
          image = this.$store.state.baseAssetUrl + this.staticPageData.image
        }
      }
      return image
    },
    phoneImgAlt(){
      let alt = "";
      if(this.staticPageData){
        if(this.staticPageData.imageAlt){
          alt = this.staticPageData.imageAlt
        }
      }
      return alt
    },
    faq(){
      if(!this.staticPageData) return null;

      if(this.staticPageData.faq){
        let questions = [];
        this.staticPageData.faq.forEach(item=>{
          questions.push({q:item.q, a:item.a});
        });

        return questions;
      }
      return false
    },
    bottomtext(){
      if(this.staticPageData.relatedText){
        return this.staticPageData.relatedText
      }
      return false;
    },
  },
  methods: {
    show1Now () {
      this.show1 = true
      this.show2 = false
      this.show3 = false
    },
    show2Now () {
      this.show1 = false
      this.show2 = true
      this.show3 = false
    },
    show3Now () {
      this.show1 = false
      this.show2 = false
      this.show3 = true
    },
    onSubmit () {
      // // console.log('on submit')
      let queries = this.$store.getters['flightSearch/buildQueryParams'](
        this.typeFlight
      )
      // // console.log('queries', queries)
      let baseUrl = this.$router.resolve({ name: 'live_quote_result' }).path
      let url = queryString.stringifyUrl(
        { url: baseUrl, query: queries },
        { arrayFormat: 'bracket' }
      )
      this.$router.push(url)
    },
    onSubmitTwo () {
      // // console.log('on submit two')
      let queries = this.$store.getters['flightSearch/buildQueryParamsTwo'](
        this.typeFlight
      )
      // // console.log('queries', queries)
      let baseUrl = this.$router.resolve({ name: 'live_quote_result_two' }).path
      let url = queryString.stringifyUrl(
        { url: baseUrl, query: queries },
        { arrayFormat: 'bracket' }
      )
      this.$router.push(url)
    },
    onSubmitThree () {
      // // console.log('on submit three')
      let queries = this.$store.getters['flightSearch/buildQueryParamsThree'](
        this.typeFlight
      )
      // // console.log('queries', queries)
      let baseUrl = this.$router.resolve({ name: 'live_quote_result_three' }).path
      let url = queryString.stringifyUrl(
        { url: baseUrl, query: queries },
        { arrayFormat: 'bracket' }
      )
      this.$router.push(url)
    }
  }
}
</script>
<style lang="stylus" scoped>@require '../css/app.styl';
.formWrapper {
  @media screen and (min-width: $breakpoint-xs) {
    box-shadow: 0 2px 15px rgba(0, 0, 0, 0.08);
    border-radius: 30px;
    background: #fff;
    padding: 40px;
    margin: 25px 0;
  }

  @media screen and (min-width: $breakpoint-md) {
    padding: 20px;
  }
}
.cards {
  @media screen and (max-width: $breakpoint-sm) {
    order: 1;
  }
}

.marketing {
  @media screen and (max-width: $breakpoint-sm) {
    order: 2;
  }
}

.mainNavCharter{
  @media screen and (max-width: 600px) {
    margin-bottom: 25px!important;
  }
}
</style>

<style scoped>
h1{
  font-size: 28px;
  line-height: normal;
  font-weight: 500;
}
h3{
  font-size: 20px;
  font-weight: 500;
}
details {
  border-bottom: 1px solid lightgray;
  padding: 0.25rem;
  padding-left: 40px;
}

details summary:before {
  content: "+";
  font-size: 24px;
  color: var(--q-primary);
  width: 40px;
  display: inline-block;
  line-height: 50px;
}

details summary {
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
  margin-left: -40px;
  text-transform: uppercase;
  letter-spacing: 1.5px;
}

details[open] summary:before {
  content: "-";
}
</style>
<style>
.homepage-bottom-seo h2{
  font-size: 16px;
}
</style>
