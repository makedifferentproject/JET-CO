<template>
  <q-dialog
    v-model="localShow"
    persistent
  >
    <q-card>
      <q-toolbar>
        <q-avatar>
          <img src="/statics/icons/icon-192x192.png" alt="logo jetandco">
        </q-avatar>

        <q-toolbar-title>{{$transFromApi(terms,'title')}}</q-toolbar-title>

        <q-btn
          flat
          round
          dense
          icon="close"
          v-close-popup
        />
      </q-toolbar>

      <q-card-section v-html="termsContent">
      </q-card-section>
      <q-card-actions align="right">
        <q-btn
          flat
          :label="$t('consent.i_accept')"
          @click="onAccept"
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script>
export default {
  name: 'UserSignUpFormConsentDialog',
  props: {
    show: {
      type: Number,
      default: 0
    },
    terms: {
      type: Object
    }
  },
  data () {
    return {
      localShow: false
    }
  },
  computed: {
    termsContent () {
      return this.$transFromApi(this.terms, 'content')
    }
  },
  watch: {
    show: {
      immediate: true,
      handler: 'setLocalShow'
    }
  },
  methods: {
    setLocalShow () {
      this.localShow = !!this.show
    },
    onAccept () {
      this.localShow = false
      this.$emit('accept')
    }
  }
}
</script>
