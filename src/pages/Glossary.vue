<template>
  <q-page>
    <div class="row">
      <div class="col-12 col-lg-10 offset-lg-1 col-xl-6 offset-xl-3">
        <base-title
          icon="list_alt"
          :title="$t('title.glossary')"
          class="q-mb-lg q-mt-md"
        />

        <div class="row q-col-gutter-md q-px-md">
          <glossary-model-wrapper
            v-for="model in $store.state.glossary.all"
            :key="model['@id']"
            :model="model"
            class="col-6 col-md-4 col-lg-3"
          />
        </div>
      </div>
    </div>
  </q-page>
</template>

<script>
import scrollTopMixin from 'mixins/scrollTopMixin'
import BaseTitle from 'components/BaseTitle'
import GlossaryModelWrapper from 'components/GlossaryModelWrapper'
import { getCurrentInstance, computed  } from 'vue'
import { useMeta } from 'quasar'
import { useStore } from 'vuex'

export default {
  name: 'PageGlossary',
  mixins: [
    scrollTopMixin
  ],
  components: {
    BaseTitle,
    GlossaryModelWrapper
  },

  setup(){
    const {proxy} = getCurrentInstance()
    const $store = useStore()

    useMeta(()=>{
      return {
        title: $store.state.meta.page.title,
      }
    })
  },
  async preFetch ({ store, redirect, currentRoute }) {
    store.commit('mutate', {property: 'meta.page.title',value: "testtiele"})
    return store.dispatch('glossary/getAircraftModels')
  }
}
</script>

<style>
</style>
