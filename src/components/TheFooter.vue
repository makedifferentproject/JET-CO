<template>
  <div class="q-py-md text-center row justify-center">
    <div class="col-12 col-sm-10 col-md-8 col-lg-6">
      <div class="row q-gutter-xs justify-center q-pt-sm q-mb-sm">

        <div class="q-px-md">
          <router-link
            :to="{ name: 'glossary' }"
            class="text-jc-black"
          >{{
            $t("title.glossary")
          }}</router-link>
        </div>
        <div class="q-px-md">
          <router-link
            :to="{
              name: 'page_show',
              params: {
                slug: 'legal-notice'
              }
            }"
            class="text-jc-black"
          >{{ $t("page.legal_notice") }}</router-link>
        </div>

        <!--
        <div class="q-px-md">
          <router-link
            :to="{
              name: 'page_show',
              params: {
                slug: 'general-terms'
              }
            }"
            class="text-jc-black"
            >{{ $t("page.terms_of_use") }}</router-link
          >
        </div>
            -->

        <div>
          &copy; 2019-{{ $store.state.currentYear }} {{$store.state.meta.title}}
          {{ $t("label.all_rights_reserved") }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { openURL } from 'quasar'

export default {
  name: 'TheFooter',
  methods: {
    openCredits () {
      openURL('https://www.sentinellesduweb.com')
    }
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';
.jc-logo {
  width: 100px;
}
</style>
