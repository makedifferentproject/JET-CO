<template>
  <q-page>
    <div class="row justify-center padding-mobile" v-if="staticPageData">
      <div class="col-xs-12 col-md-8 col-xl-8">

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

      </div>
    </div>
    <div class="row justify-center">
      <div class="col-xs-12 col-md-8 col-xl-8">
        <flight-search-result v-if="$store.state.flightSearch.lastSearch" :hideTop="true"></flight-search-result>
      </div>
    </div>
    <quote-request-float-action-btn></quote-request-float-action-btn>
    <base-page-scroller />
  </q-page>
</template>

<script>
import { Loading, useMeta } from 'quasar'
import { useStore } from 'vuex'
import { ref } from 'vue'
// import queryString from 'query-string'
import parseFlightSearchQuery from 'src/utilities/parseFlightSearchQuery'

import scrollTopMixin from 'mixins/scrollTopMixin'
import FlightSearchResult from 'components/tour/FlightSearchResult'
import QuoteRequestFloatActionBtn from 'components/QuoteRequestFloatActionBtn'
// import LiveQuoteFormWrapperTwo from 'components/LiveQuoteFormWrapperTwo'
// import LiveQuoteFormTwo from 'components/LiveQuoteFormTwo'
// import LiveQuoteSubmitBtnTwo from 'components/LiveQuoteSubmitBtnTwo'

export default {
  name: 'StaticPageTour',
  async preFetch({ store, redirect, currentRoute }){
    var _route = currentRoute;
    var _store = store;

    let slug = _route.fullPath;

    if(slug[0] == "/") slug = slug.slice(1);

    Loading.show()

    await new Promise((resolve, reject)=>{

      // GET STATIC PAGE
      _store.dispatch('fetchItems', {url: '/api/staticpages?slug='+slug})
      .then(async r => {
        await _store.commit('mutate', {property: 'staticpage', value: r.data})

        await _store.commit('flightSearch/resetSearchTwo')

        let funcZero = function (val){
          if(!val) return val;
          return val.toString().padStart(2,"0");
        };

        let date = new Date();
        date.setDate(date.getDate() + 1);
        date = date.getFullYear()+"-"+funcZero(date.getMonth()+1)+"-"+funcZero(date.getDate());

        let radiusObj = null;
        let radiusIndex = null;

        if(r.data.data.radius){
          let radius = [25,50,100,200,500];

          // Si le radius n'est pas dans la liste, prendre le plus proche
          let closest = radius.reduce((prev, curr) =>
            Math.abs(curr - r.data.data.radius) < Math.abs(prev - r.data.data.radius) ? curr : prev
          );

          radiusIndex = (radius.indexOf(closest)+1);
          radiusObj = {id:(radius.indexOf(closest)+1), name:closest+" miles", value:(radius.indexOf(closest)+1)};
        }

        let queries = {
          "airportStart": r.data.data.airportStart.id,
          "dateSearch": date,
          "radius": radiusIndex,
          "numPassengers": 1,
          "type": "airplane"
        };
        await _store.commit('mutate', {property: 'flightSearch.searchParams', value: {
          "legs": [{airportStart: r.data.data.airportStart, airportArrival: r.data.data.airportStart, numPassengers: 1, dateLeg: date},{airportStart: null, airportArrival: null, numPassengers: 1, dateLeg: null}],
          "aircraftServices":[],
          "aircraftCategory": null,
          "aircraftYearOfReleaseLimit": null,
          "directFlight": true,
          "hasCarbonNeutrality": true,
          "isAmbulance": false,
          "typeAircraft": "private_jet",
          "isCargo": false,
          "dateSearch": date,
          "numPassengers": "1",
          "radius": radiusObj,
          "type": "airplane"
        }})

        await _store.dispatch('flightSearch/postFlightSearchTwo', {
          lastUrlSearch: _route.fullPath,
          payload: queries
        }).then(() => { resolve() }).catch(() => { reject() })

      }) .catch(() => { reject() })
    })
    .then(()=>{
      Loading.hide()

    })
    .catch((e)=>{
      Loading.hide()
      redirect("/");
    })
  },

  // async created(){
  //   var _route = this.$route;
  //   var _store = this.$store;

  //   let slug = _route.fullPath;

  //   if(slug[0] == "/") slug = slug.slice(1);

  //   Loading.show()

  //   await new Promise((resolve, reject)=>{

  //     // GET STATIC PAGE
  //     _store.dispatch('fetchItems', {url: '/api/staticpages?slug='+slug})
  //     .then(async r => {
  //       await _store.commit('mutate', {property: 'staticpage', value: r.data})

  //       await _store.commit('flightSearch/resetSearchTwo')

  //       let funcZero = function (val){
  //         if(!val) return val;
  //         return val.toString().padStart(2,"0");
  //       };

  //       let date = new Date();
  //       date = date.getFullYear()+"-"+funcZero(date.getMonth()+1)+"-"+funcZero(date.getDate());

  //       let queries = {
  //         "airportStart": r.data.data.airportStart.id,
  //         "dateSearch": date,
  //         "numPassengers": 1,
  //         "type": "airplane"
  //       };
  //       await _store.commit('mutate', {property: 'flightSearch.searchParams', value: {
  //         "legs": [{airportStart: r.data.data.airportStart, airportArrival: r.data.data.airportStart, numPassengers: 1}],
  //         "dateSearch": date,
  //         "numPassengers": "1",
  //         "radius": null,
  //         "type": "airplane"
  //       }})

  //       await _store.dispatch('flightSearch/postFlightSearchTwo', {
  //         lastUrlSearch: _route.fullPath,
  //         payload: queries
  //       }).then(() => { resolve() }).catch(() => { reject() })

  //     }) .catch(() => { reject() })
  //   })
  //   .then(()=>{
  //     Loading.hide()

  //   })
  //   .catch((e)=>{
  //     Loading.hide()
  //     // redirect("/");
  //   })
  // },


  setup(){
    const $store = useStore()

    useMeta(()=>{

      if($store){
        if($store.state.staticpage){

          const staticpage = $store.state.staticpage;

          let script = null;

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




  components: {
    FlightSearchResult,
    QuoteRequestFloatActionBtn,
    // LiveQuoteFormWrapperTwo,
    // LiveQuoteSubmitBtnTwo,
    // LiveQuoteFormTwo
  },
  mixins: [
    scrollTopMixin
  ],
  methods:{
  },
  computed:{
    staticPageData(){
      if(!this.$store.state.staticpage) return ""
      return this.$store.state.staticpage.data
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



    // /\ COMPUTED /\
  }

}
</script>

<style>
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
    margin: 2rem 0 1rem;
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


</style>
