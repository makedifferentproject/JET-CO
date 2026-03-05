<template>
  <div class="row" v-if="data">

    <div class="col-sm-12 col-md-8 offset-md-2 page">

      <div class="titre-bloc">
        <div class="skewbloc"></div>
        <h1>{{ data.title }}</h1>
      </div>

      <div class="info">
        <div class="infolabel">{{ $t("label.learn_more") }}</div>
        <p class="ai-summary">
          {{ data.description }}
        </p>
      </div>

      <div class="redirectbtn_zone" v-if="getUrl" >
        <router-link id="redirectbtn" :to="getUrl">{{$t('label.view_results')}}</router-link>
      </div>

      <div class="info-row">
        <div v-if="tableau">
          <div class="label">{{ $t("label.details") }}</div>
          <div class="table" v-html="tableau"></div>
        </div>

        <div v-if="sample">
          <div class="label">{{ $t("label.results_overview") }}</div>
          <div v-html="sample"></div>
        </div>
        <div v-if="faq">
          <div class="label">{{ $t("label.faq") }}</div>
          <div v-html="faq"></div>
        </div>
      </div>

      <div v-if="pageliee" class="relatedcontent">
        <div class="label">{{ $t("label.related_page") }}</div>
        <div v-html="pageliee"></div>
      </div>

    </div>

  </div>
</template>

<script>

import { Loading, useMeta } from 'quasar'
import { useStore } from 'vuex'


export default {
  name: 'StaticPageSEO',

  async preFetch ({ store, currentRoute, redirect }) {
    Loading.show()

    let slug = currentRoute.params.slug;
    if(slug[0] == "/") slug = slug.slice(1);

    await new Promise((resolve, reject)=>{

      // GET STATIC PAGE
      store.dispatch('fetchItems', {
        url: '/api/staticpages?slug='+slug
      })
      .then(r => {
        store.commit('mutate', {
          property: 'staticpage',
          value: r.data
        })

        // Get SAMPLE
        store.dispatch('fetchItems', {
          url: '/api/staticpages/sample?slug='+slug
        })
        .then(ret=>{
          ret = ret.data;

          if(ret.valid){
            store.commit('mutate', {
              property: 'staticpagesample',
              value: ret
            })
            resolve()
          }
          reject()
        })
        .catch(()=>{ // console.log("error"); reject() });
      })
      .catch(() => {
        Loading.hide()
        reject()
      })

    })
    .then(()=>{
      Loading.hide()
    })
    .catch(()=>{
      Loading.hide()
      // redirect("/");
    })

  },
  async created () {
    // // console.log("%cDEBUG","color:lime");
    // // console.log(this.$route);

    Loading.show()

    await this.loadApiStaticPage(this.$route.path)
    .then(()=>{
      Loading.hide()
    })
    .catch(()=>{
      Loading.hide()
      redirect("/");
    })
  },
  setup(){
    // const $store = useStore()
    // const staticpage = $store.state.staticpage;
    // // console.log("====================================================");
    // // console.log("====================================================");
    // // console.log("====================================================");
    // // console.log("====================================================");
    // // console.log($store.state.staticpage);

    useMeta(()=>{
      const $store = useStore()
      const staticpage = $store.state.staticpage;
      if(!staticpage) return {};

      let script = null;
      // return {};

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
          description: {
            name: 'description',
            content: staticpage.data.metaDescription
          },
        },
        script: script
      }
    })
  },
  methods:{
    loadApiStaticPage(slug){
      if(slug[0] == "/") slug = slug.slice(1);

      return new Promise((resolve, reject)=>{

        // GET STATIC PAGE
        this.$store.dispatch('fetchItems', {
          url: '/api/staticpages?slug='+slug
        })
        .then(r => {
          // // console.log("=====STATICPAGE======");
          // // console.log(r);

          // console.log("%cCREATD","color:red;font-size25px");
          // console.log(r.data);

          this.$store.commit('mutate', {
            property: 'staticpage',
            value: r.data
          })

          // Get SAMPLE
          this.$store.dispatch('fetchItems', {
            url: '/api/staticpages/sample?slug='+slug
          })
          .then(ret=>{
            // // console.log("=====STATICPAGESAMPLE======");
            // // console.log(ret);
            ret = ret.data;

            if(ret.valid){
              this.$store.commit('mutate', {
                property: 'staticpagesample',
                value: ret
              })

            }

          })
          .catch(()=>{
            // console.log("error")
          });
          resolve()
        })
        .catch(() => {
          Loading.hide()
          redirect('/')
          reject()
        })

      });
    }
  },
  computed:{
    data(){
      if(!this.$store.state.staticpage) return ""

      return this.$store.state.staticpage.data
    },
    pageliee(){
      if(this.data.relatedText){
        return this.data.relatedText
      }
      return false;
    },
    sample(){

      if(!this.$store.state.staticpagesample) return "";

      var data = this.$store.state.staticpagesample.data;

      var content = "";

      data.forEach(item=>{
        let image= "/statics/private_jet.jpg";
        let fare = "N/A";
        let name = "";

        if(item.fare) fare = item.fare +" $";
        if(item.image) image = this.$store.state.baseAssetUrl + item.image;
        if(item.name) name = item.name;

        if(name == "" && item.type) name = item.type;

        content += `
          <div class="sample">
            <img src="${image}" alt="">
            <div class="sample-info">
              <div class="title">${name}</div>
              <div class="fare">
                <div>${fare}</div>
              </div>
            </div>
          </div>
        `;
      });

      return content;

    },
    tableau(){
      // // console.log("DATA==================");
      // // console.log(this.data);

      if(this.data.tableau){
        let data = this.data.tableau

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
    getUrl(){
      // HANDLE REDIRECT LINK
      if(this.data){
        let date = new Date();
        date = date.getFullYear()+"-"+(date.getMonth()+1)+"-"+date.getDate();

        // Fix if charter has only start airport
        if(!this.data.airportArrival) this.data.airportArrival = this.data.airportStart;

        let url = "/";
        switch(this.$store.state.staticpage.type){
          case "TOUR":
            url = `/live-quote/searchtwo?airportStart=${this.data.airportStart.id}&dateSearch=${date}`;
            break;
          case "AIRLINE":
            url = `/live-quote/searchthree?airportStart=${this.data.airportStart.id}&airportArrival=${this.data.airportArrival.id}&dateSearch=${date}`;
            break;
          case "CHARTER":
            url = `/live-quote/search?legs[0].airportStart=/api/airports/${this.data.airportStart.id}&legs[0].airportArrival=/api/airports/${this.data.airportArrival.id}&legs[0].dateLeg=${date}&legs[0].numPassengers=1&typeAircraft=`;
            break;
          case "MODEL":
            url = `/live-quote/search?legs[0].airportStart=/api/airports/1&legs[0].airportArrival=/api/airports/2&legs[0].dateLeg=${date}&legs[0].numPassengers=1&typeAircraft=`;
            break;
          case "EMPTYLEG":
            url = `/empty-legs`;
            break;
        }

        return url;
      }
      return "";
    },
    faq(){
      if(this.data.faq){
        let questions = [];
        this.data.faq.forEach(item=>{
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
  .page{
    padding: 1rem;
  }
  h1{
    font-size: 30px;
    line-height: 3rem;
    font-weight: bold;
    margin: 1rem;
  }
  .titre-bloc{
    position: relative;
    align-items: center;
    display: grid;
    margin: 2rem 0;
    grid-template-columns: auto 1fr;
    grid-gap: 1rem;
  }
  .skewbloc{
    background: var(--q-primary);
    width: 6px;
    height: 100%;
    border-radius: 3px;
  }
  .ai-summary{
    font-size: 18px;
    margin: 10px 0 0;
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

  .info {
    background: hsl(0 0% 97% / 1);
    padding: 1rem;
    border-radius: 10px;
    border: 1px solid lightgray;
  }
  .infolabel{
    font-size: 16px;
    font-weight: bold;
    display: inline-block;
    border-bottom: 2px solid var(--q-primary);
  }

  .sample {
    display: grid;
    grid-template-columns: 128px  1fr;
    background: #fff;
    border-radius: 4px;
    margin-bottom: 1rem;
    border: 1px solid lightgray;
    overflow: hidden;
  }
  .sample img {
    object-fit: cover;
    width: 128px;
    height: 110px;
  }
  .sample .title {
    font-size: 20px;
    line-height: 20px;
  }
  .sample-info {
    padding: 0.5rem;
    display: grid;
    grid-template-rows: 1fr auto;
    padding: 1rem;
  }
  .sample .fare {
    text-align: right;
  }
  .sample .fare div {
    background: var(--q-primary);
    display: inline-block;
    padding: 0.25rem 0.75rem;
    border-radius: 18px;
    font-weight: bold;
    white-space: nowrap;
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

  .redirectbtn_zone{
    margin-top: 2rem;
    text-align: right;
  }
  #redirectbtn  {
    border-radius: 1rem;
    padding: 1rem 2rem;
    font-weight: bold;
    background: var(--q-primary);
    text-transform: uppercase;
    text-align: center;
    color: #000;
    transition: 0.3s;
    display: inline-block;
  }
  #redirectbtn:hover{
    background: #e8bf0f;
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
