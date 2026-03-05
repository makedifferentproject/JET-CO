<template>
  <q-page v-if="staticPageData">
    <!-- <show-page-title
        class="col-12 col-md-10 col-lg-8 q-pb-lg"
        :label="$t('label.aircraft')"
        :class-t="'font-weight: 600; font-size: 28px; line-height: 16px;'"
      /> -->
    <div class="bg-white wrapper">
      <div style="position:relative">
        <q-img
          :src="imgSrc"
          width="100%"
          :ratio="177 / 53"
          :alt="staticPageData.imageAlt"
        />
        <h2 data-v-1b5fccc9="" class="absolute-bottom-right text-uppercase bg-black text-white gt-xs text-body1 q-my-none topTitle">{{ staticPageData.aircraftModel.modelFullName }}</h2>
      </div>

      <div style="padding:2rem">

        <div class="titre-bloc">
          <h1>{{ staticPageData.title }}</h1>
        </div>

        <details class="info">
          <summary class="infolabel">{{ $t("label.learn_more") }}</summary>
          <p class="ai-summary">
            {{ staticPageData.description }}
          </p>
        </details>

        <div class="info-row">
          <div v-if="tableau">
            <div class="label">{{ $t("label.details") }}</div>
            <div class="table" v-html="tableau"></div>
          </div>
        </div>

        <div class="info-row">
          <div v-if="faq">
            <div class="label">{{ $t("label.faq") }}</div>
            <div v-html="faq"></div>
          </div>
        </div>

        <div class="info-row">
          <div v-if="pageliee" class="relatedcontent">
            <div class="label">{{ $t("label.related_page") }}</div>
            <div v-html="pageliee"></div>
          </div>
        </div>

      </div>

    </div>

  </q-page>
</template>

<script>
import { Loading } from 'quasar'
import scrollTopMixin from 'mixins/scrollTopMixin'
import structuredDataMixin from 'mixins/structuredDataMixin'
import { useStore } from 'vuex'
import { useMeta } from 'quasar'
import { StructuredData } from '@/composables/structuredData'

// import AircraftShowGallery from 'components/AircraftShowGallery'
// import AircraftShowHead from 'components/AircraftShowHead'
// import AircraftShowInfoProfile from 'components/AircraftShowInfoProfile'
import ShowCertificationsWrapper from 'components/ShowCertificationsWrapper'
import ShowLegalNotice from 'components/ShowLegalNotice'
import ShowInfoPayment from 'components/ShowInfoPayment'
import ShowPageEmptyLegs from 'components/ShowPageEmptyLegs'
// import ShowPageTitle from '../components/ShowPageTitle'

export default {
  name: 'PageAircraftShow',
  mixins: [
    scrollTopMixin,
    structuredDataMixin
  ],
  components: {
    // AircraftShowGallery,
    // AircraftShowHead,
    // AircraftShowInfoProfile,
    ShowCertificationsWrapper,
    ShowLegalNotice,
    ShowInfoPayment,
    ShowPageEmptyLegs
    // ShowPageTitle
  },
  setup(){
    const {getAircraftStructuredData} = StructuredData()
    const $store = useStore()

    useMeta(()=>{

      if($store){
        if($store.state.staticpage){

          const staticpage = $store.state.staticpage;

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
            title: staticpage.data.title + $store.getters['meta/appendedTitle'],
            meta: {
              description: {name: 'description',content: staticpage.data.metaDescription},
              ogTitle: { property: 'og:title', content: staticpage.data.title },
              ogDescription: { property: 'og:description', content: staticpage.data.metaDescription }
            },
            script: script
          }
        }
      }

    })
  },
  async preFetch ({ store, currentRoute, redirect }) {

    var _route = currentRoute;
    var _store = store;

    let slug = _route.fullPath;
    if(slug[0] == "/") slug = slug.slice(1);

    // GET STATIC PAGE
    let seo = _store.dispatch('fetchItems', {url: '/api/staticpages?slug='+slug})
    .then(async r => {

      // Load static page data
      await _store.commit('mutate', {property: 'staticpage', value: r.data})

    }) .catch(() => {
      redirect("/")
    })


    return Promise.all([seo])
    .then(() => {
      Loading.hide()
    })
    .catch(() => {
      Loading.hide()

    })
  },
  // async created () {
  //   Loading.show()

  //   var _route = this.$route;
  //   var _store = this.$store;

  //   let slug = _route.fullPath;
  //   if(slug[0] == "/") slug = slug.slice(1);

  //   // GET STATIC PAGE
  //   let seo = _store.dispatch('fetchItems', {url: '/api/staticpages?slug='+slug})
  //   .then(async r => {

  //     // Load static page data
  //     await _store.commit('mutate', {property: 'staticpage', value: r.data})

  //     await _store.commit('flightSearch/resetSearchTwo')

  //   }) .catch(() => {

  //   })

  //   await Promise.all([seo])
  //   // IF GOOD, HIDE THE LOADER
  //   Loading.hide()
  // },

  computed: {
    staticPageData(){
      if(!this.$store.state.staticpage) return ""
      return this.$store.state.staticpage.data
    },
    imgSrc(){
      let image = "/statics/private_jet.jpg";
      if(this.staticPageData.image){
        image = this.$store.state.baseAssetUrl + this.staticPageData.image
      }
      return image
    },
    tableau(){
      if(this.staticPageData.tableau){
        let data = this.staticPageData.tableau

        if (!Array.isArray(data) || data.length === 0) return '';

        let html = '<table><thead><tr>';
        data[0].forEach(value => {
          if(value){
            html += `<th>${value}</th>`;
          }
        });
        html += '</tr></thead><tbody>';

        data.forEach((item, key) => {
          if(key == 0) return;
          html += '<tr>';
          item.forEach(td => { if(td) html += `<td>${td}</td>`; });
          html += '</tr>';
        });
        html += '</tbody></table>';
        return html;
      }
      return "";
    },
    // structuredData () {
    //   // https://stackoverflow.com/questions/32560914/position-property-required-for-itemlist-with-product-list-items
    //   let data = {
    //     '@context': 'http://schema.org',
    //     '@type': 'Vehicle',
    //     name: this.title,
    //     brand: this.getCompanyStructuredData(this.aircraft.ownedBy),
    //     seatingCapacity: this.aircraft.seatsAvailable,
    //     productionDate: this.aircraft.yearOfRelease,
    //     vehicleEngine: this.aircraft.model.engineType,
    //     vehicleIdentificationNumber: this.aircraft.registrationNumber,
    //     vehicleSeatingCapacity: this.aircraft.seatsAvailable,
    //     model: this.aircraft.model.modelFullName
    //   }

    //   data.description = this.aircraft.translations.en.profile ? this.aircraft.translations.en.profile : this.title

    //   let image = this.aircraft.pictures.length > 0 ? this.aircraft.pictures[0].imageName : null

    //   if (image) {
    //     data.image = image
    //   }

    //   return JSON.stringify(data)
    // },
    pageliee(){
      if(this.staticPageData.relatedText){
        return this.staticPageData.relatedText
      }
      return false;
    },
    faq(){
      if(this.staticPageData.faq){
        let questions = [];
        this.staticPageData.faq.forEach(item=>{
          questions.push(`
            <b>${item.q}</b>
            <p>${item.a}</p>
          `);
        });

        return questions.join("");
      }
      return ""
    }
  }
}
</script>

<style>
  .topTitle {
    font-size: 25px;
    letter-spacing: 0.1em;
    padding: 10px 50px;
    bottom: -10px;
  }
  h1{
    font-size: 26px;
    line-height: 3rem;
    font-weight: bold;
    margin: 0;
  }
  .titre-bloc{
    position: relative;
    align-items: center;
    display: grid;
    margin: 0rem 0 1rem;
    grid-template-columns: auto 1fr;
    grid-gap: 1rem;
  }
  .ai-summary{
    font-size: 14px;
    margin: 0;
    padding: 0 1rem 1rem;
  }

  .info {
    background: hsl(0 0% 97% / 1);
    border-radius: 10px;
    border: 1px solid lightgray;
  }
  .infolabel{
    font-size: 14px;
    font-weight: bold;
    cursor: pointer;
    padding: 1rem;
  }
  summary.infolabel:before {
    content: "keyboard_arrow_down";
    font-family: 'Material Icons';
    font-size: 24px;
    line-height: 20px;
    vertical-align: bottom;
    margin-right: 1rem;
  }
  [open] summary.infolabel:before{
    content: "keyboard_arrow_up";
  }
  .info-row{
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(0px, 1fr));
    grid-gap: 1rem;
    margin-top: 2rem;
  }

  .label {
    font-size: 16px;
    font-weight: bold;
    margin-bottom: 1rem;
    border-bottom: 2px solid var(--q-primary);
    display: inline-block;
  }
  .table{
    border: 1px solid lightgray;
    border-radius: 4px;
    overflow: hidden;
  }

  .table table {
    border-collapse: collapse;
    width: 100%;
    background: #fff;
  }
  .table table th, .table table td {
    padding: .5rem 1rem;
    text-align: left;
  }

  .table table tbody tr {
    border-top: 1px solid #0002;
  }

  .relatedcontent a{
    text-decoration: underline;
    color: #000;
  }

  @media (max-width:1024px){
    h1{
      font-size: 26px;
      line-height: 2.6rem;
      margin: 0.5rem;
    }
    .info-row{
      grid-template-columns: 1fr;
      grid-gap: 2rem;
    }
    #redirectbtn {
      width:100%;
    }
  }
</style>

<style lang="stylus" scoped>@require '../../css/app.styl';
.wrapper {
  max-width: 820px;
  margin-left: auto;
  margin-right: auto;
}

.shadow {
  box-shadow: 0px 4px 30px rgba(0, 0, 0, 0.05);
}

.certifications {
  @media screen and (min-width: $breakpoint-xs) {
    margin-left: 8.3333%;
  }
}
</style>
