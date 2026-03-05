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
    <div class="row justify-center q-mt-md">
      <div class="col-xs-12 col-md-8 col-xl-8">
        <div v-if="aircrafts" class="padding-mobile">

          <router-link :to="'/aircrafts/'+item.slug" v-for="item in aircrafts" class="aircraft shadow-1">
            <img :src="srcImg(item)" :alt="item.model.modelFullName + ' aicraft image'">
            <div>
              <small>{{ $t('aircraft.model.modelFullName')}}</small>
              <span v-if="item.aircraftCategory"><b>{{ item.aircraftCategory.name }}</b>&nbsp;|&nbsp;</span>
              <b>{{ item.model.modelFullName }}</b>
            </div>
            <div>
              <small>{{ $t('aircraft.registrationNumber')}}</small>
              <b>{{ item.registrationNumber }}</b>
            </div>
            <div class="iconWrapper">
              <q-btn
                icon="search"
                round
                flat
                size="md"
                :to="'/aircrafts/'+item.slug"
              />
            </div>
          </router-link>

        </div>
      </div>
    </div>
    <quote-request-float-action-btn></quote-request-float-action-btn>
    <base-page-scroller />
  </q-page>
</template>

<script>
import { Loading, useMeta } from 'quasar'
import { useStore } from 'vuex'

import scrollTopMixin from 'mixins/scrollTopMixin'
import FlightSearchResult from 'components/FlightSearchResult'
import QuoteRequestFloatActionBtn from 'components/QuoteRequestFloatActionBtn'

export default {
  name: 'StaticPageCharter',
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

        let url = '/api/aircrafts?ownedBy.isAircraftPageVisible&pagination=false&defaultAirport.id=' + r.data.data.airportStart.id;
        if(r.data.data.aircraftModel){
          url += '&model.id='+r.data.data.aircraftModel.id;
        }
        _store.dispatch('fetchItems', {url: url})
        .then(aircraftResults=>{
          _store.commit('mutate', {property: 'charterAircrafts', value: JSON.parse(JSON.stringify(aircraftResults))})
          resolve()

        })
        .catch(()=>{reject()})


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

  //       let url = '/api/aircrafts?ownedBy.isAircraftPageVisible&pagination=false&defaultAirport.id=' + r.data.data.airportStart.id;
  //       if(r.data.data.aircraftModel){
  //         url += '&model.id='+r.data.data.aircraftModel.id;
  //       }
  //       _store.dispatch('fetchItems', {url: url})
  //       .then(aircraftResults=>{
  //         _store.commit('mutate', {property: 'charterAircrafts', value: JSON.parse(JSON.stringify(aircraftResults))})
  //         resolve()

  //       })
  //       .catch(()=>{reject()})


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
    QuoteRequestFloatActionBtn
  },
  mixins: [
    scrollTopMixin
  ],
  methods:{
    srcImg(item){
      let image = "/statics/private_jet.jpg";
      if(item.pictures.length){
        image = this.$store.state.baseAssetUrl + item.pictures[0].imageName
      }
      return image
    }
  },
  computed:{
    staticPageData(){
      if(!this.$store.state.staticpage) return ""
      return this.$store.state.staticpage.data
    },
    aircrafts(){
      if(!this.$store.state.charterAircrafts) return ""
      return this.$store.state.charterAircrafts.data["hydra:member"]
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


  .relatedcontent{
    margin-top:2rem;
  }
  .relatedcontent a{
    text-decoration: underline;
    color: #000;
  }

  .aircraft {
    background: white;
    margin-bottom: 1rem;
    display: grid;
    grid-template-columns: auto 1fr 1fr auto;
    grid-gap: 1rem;
    border-radius: 6px;
    align-items: center;
    padding-right: 0.5rem;
    color: #000;
  }

  .aircraft small {
    display: block;
  }

  .aircraft img{
    width: 100px;
    height: 60px;
    border-radius: 6px;
    object-fit: cover;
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
