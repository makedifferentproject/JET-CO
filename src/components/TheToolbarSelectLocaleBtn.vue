<template>
  <q-btn-dropdown
    :icon="`img:/statics/flags/${$i18n.locale}.svg`"
    flat
    color="white"
    auto-close
    size="lg"
    dense
    class="jc-locale-btn q-mx-sm"
  >
    <q-list>
      <q-item
        clickable
        v-close-popup
        v-for="locale in locales"
        :key="locale"
        @click="setLang(locale)"
        dense
      >
        <q-item-section dense>
          <q-img
            :src="`/statics/flags/${locale}.svg`"
            class="jc-img-dropdown"
            style="width:30px;margin-left:auto;margin-right:auto"
          />
        </q-item-section>
      </q-item>
    </q-list>
  </q-btn-dropdown>
</template>

<script>
export default {
  name: 'TheToolbarSelectLocaleBtn',
  computed: {
    locales () {
      let all = Object.keys(this.$i18n.messages)
      let i = all.indexOf(this.$i18n.locale)
      if (i > -1) {
        all.splice(i, 1)
      }
      return all
    }
  },
  methods: {
    setLang (lang) {
      this.$i18n.locale = lang

      import(`quasar/lang/${lang}`).then(lang => {
        /* webpackInclude: /(fr|de|en-us)\.js$/ */
        this.$q.lang.set(lang.default)
      })

      if (this.$store.state.user.details.token !== null) {
        this.$store.dispatch('user/edit', {
          'id': this.$store.state.user.details.id,
          'preferredLanguage': this.$store.state.localeAppVsApiValues[lang]
        })
          .then(r => console.log(r))
          .catch(() => { })
      }
    }
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';
.jc-locale-btn :deep(){
  .q-btn-dropdown__arrow {
    display: none;
  }
}
</style>
