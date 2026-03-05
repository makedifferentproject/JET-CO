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
import { date, Loading, useMeta } from 'quasar'
import { useStore } from 'vuex'

import scrollTopMixin from 'mixins/scrollTopMixin'
import FlightSearchResult from 'components/FlightSearchResult'
import QuoteRequestFloatActionBtn from 'components/QuoteRequestFloatActionBtn'

export default {
  name: 'StaticPageCharters',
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

        await _store.commit('flightSearch/resetSearch')

        let funcZero = function (val){
          return val.toString().padStart(2,"0");
        };

        let date1 = new Date();
        date1.setDate(date1.getDate() + 1);

        let date2 = new Date();
        date2.setDate(date2.getDate() + 7);

        // let dateStart = date1.getFullYear()+"/"+funcZero((date1.getMonth()+1))+"/"+funcZero(date1.getDate())+' '+funcZero(date1.getHours())+':'+funcZero(date1.getMinutes());
        let dateStart = date1.getFullYear()+"/"+funcZero((date1.getMonth()+1))+"/"+funcZero(date1.getDate())+' 12:00';

        let dateArrival = date2.getFullYear()+"/"+funcZero((date2.getMonth()+1))+"/"+funcZero(date2.getDate())+' '+funcZero(date2.getHours())+':'+funcZero(date2.getMinutes());

        let queries = {
          "aircraftCategory": null,
          "aircraftYearOfReleaseLimit": null,
          "directFlight": true,
          "hasCarbonNeutrality": true,
          "isAmbulance": false,
          "isCargo": false,
          "typeAircraft": "private_jet",
          "typeFlight": "one_way",
          "aircraftServices": [],
          "limit": 20,
          "legs": [
            {
              "airportStart": "/api/airports/"+r.data.data.airportStart.id,
              "airportArrival": "/api/airports/"+r.data.data.airportArrival.id,
              "dateLeg": dateStart,
              "numPassengers": 1
            }
          ]
        };

        r.data.data.airportStart["@id"] = "/api/airports/"+r.data.data.airportStart.id
        r.data.data.airportArrival["@id"] = "/api/airports/"+r.data.data.airportArrival.id

        _store.commit('mutate', {property: 'flightSearch.currentTab', value: "one_way"})

        await _store.commit('mutate', {property: 'flightSearch.searchParams', value: {
          "aircraftCategory": null,
          "aircraftYearOfReleaseLimit": null,
          "directFlight": true,
          "hasCarbonNeutrality": true,
          "isAmbulance": false,
          "isCargo": false,
          "typeAircraft": "private_jet",
          "typeFlight": "one_way",
          "aircraftServices": [],
          "legs": [
            {
              "airportStart": r.data.data.airportStart,
              "airportArrival": r.data.data.airportArrival,
              "dateLeg": dateStart,
              "numPassengers": 1
            },
            {
              "airportStart": r.data.data.airportArrival,
              "airportArrival": r.data.data.airportStart,
              "dateLeg": dateArrival,
              "numPassengers": 1
            }
          ]
        }})


        await _store.dispatch('flightSearch/postFlightSearch', {
          lastUrlSearch: _route.fullPath,
          payload: queries
        }).then(() => { resolve() }).catch(() => { reject() })

      }) .catch(() => { reject() })
    })
    .then(()=>{
      Loading.hide()

    })
    .catch((e)=>{
      console.error("ERROR",e)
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

  //       await _store.commit('flightSearch/resetSearch')

  //       let funcZero = function (val){
  //         return val.toString().padStart(2,"0");
  //       };

  //       let date1 = new Date();
  //       date1.setDate(date1.getDate() + 1);

  //       let date2 = new Date();
  //       date2.setDate(date2.getDate() + 7);

  //       // let dateStart = date1.getFullYear()+"/"+funcZero((date1.getMonth()+1))+"/"+funcZero(date1.getDate())+' '+funcZero(date1.getHours())+':'+funcZero(date1.getMinutes());
  //       let dateStart = date1.getFullYear()+"/"+funcZero((date1.getMonth()+1))+"/"+funcZero(date1.getDate())+' 12:00';

  //       let dateArrival = date2.getFullYear()+"/"+funcZero((date2.getMonth()+1))+"/"+funcZero(date2.getDate())+' '+funcZero(date2.getHours())+':'+funcZero(date2.getMinutes());

  //       let queries = {
  //         "aircraftCategory": null,
  //         "aircraftYearOfReleaseLimit": null,
  //         "directFlight": true,
  //         "hasCarbonNeutrality": true,
  //         "isAmbulance": false,
  //         "isCargo": false,
  //         "typeAircraft": "private_jet",
  //         "typeFlight": "one_way",
  //         "aircraftServices": [],
  //         "limit": 20,
  //         "legs": [
  //           {
  //             "airportStart": "/api/airports/"+r.data.data.airportStart.id,
  //             "airportArrival": "/api/airports/"+r.data.data.airportArrival.id,
  //             "dateLeg": dateStart,
  //             "numPassengers": 1
  //           }
  //         ]
  //       };

  //       r.data.data.airportStart["@id"] = "/api/airports/"+r.data.data.airportStart.id
  //       r.data.data.airportArrival["@id"] = "/api/airports/"+r.data.data.airportArrival.id

  //       _store.commit('mutate', {property: 'flightSearch.currentTab', value: "one_way"})

  //       await _store.commit('mutate', {property: 'flightSearch.searchParams', value: {
  //         "aircraftCategory": null,
  //         "aircraftYearOfReleaseLimit": null,
  //         "directFlight": true,
  //         "hasCarbonNeutrality": true,
  //         "isAmbulance": false,
  //         "isCargo": false,
  //         "typeAircraft": "private_jet",
  //         "typeFlight": "one_way",
  //         "aircraftServices": [],
  //         "legs": [
  //           {
  //             "airportStart": r.data.data.airportStart,
  //             "airportArrival": r.data.data.airportArrival,
  //             "dateLeg": dateStart,
  //             "numPassengers": 1
  //           },
  //           {
  //             "airportStart": r.data.data.airportArrival,
  //             "airportArrival": r.data.data.airportStart,
  //             "dateLeg": dateArrival,
  //             "numPassengers": 1
  //           }
  //         ]
  //       }})


  //       await _store.dispatch('flightSearch/postFlightSearch', {
  //         lastUrlSearch: _route.fullPath,
  //         payload: queries
  //       }).then(() => { resolve() }).catch(() => { reject() })

  //     }) .catch(() => { reject() })
  //   })
  //   .then(()=>{
  //     Loading.hide()

  //   })
  //   .catch((e)=>{
  //     console.error("ERROR",e)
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
    QuoteRequestFloatActionBtn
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

    currentTab: {
      get () {
        return "one_way"
      },
      set (value) {
        this.$store.commit('mutate', {
          property: 'flightSearch.currentTab',
          value: value
        }, {
          root: true
        })
      }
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


  .relatedcontent{
    margin-top:2rem;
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
