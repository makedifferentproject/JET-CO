<template>
  <div class="text-center">
    <q-img
      :src="image"
      :alt="imageAlt"
      class="q-my-lg"
      @load="imageRendered = true"
      style="max-width: 400px"
    />
    <transition
      appear
      enter-active-class="animated zoomIn"
      leave-active-class="animated zoomOut"
    >
      <div v-if="imageRendered">
        <div class="text-h6 ltsp-sm text-center text-uppercase">
          {{ $t("label.download_application") }}
        </div>
        <div class="row justify-center q-gutter-sm q-mt-xs q-mb-lg">
          <div class="">
            <a
              href="https://apps.apple.com/fr/app/jet-co/id1479047630"
              target="_blank"
            >
              <img
                v-lazy="`/statics/btn_app_store/ios/${$i18n.locale}.svg`"
                class="jc-img cursor-pointer"
                alt="apple store logo"
              />
            </a>
          </div>

          <div>
            <a
              href="https://play.google.com/store/apps/details?id=org.quasar.cordova.app"
              target="_blank"
            >
              <img
                v-lazy="`/statics/btn_app_store/android/${$i18n.locale}.png`"
                class="jc-img cursor-pointer"
                alt="play store logo"
              />
            </a>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>

export default {
  name: 'HomeApplicationMarketing',
  props:{
    image:{
      type: String,
      default: require(`assets/appli-home-v2.png`)
    },
    imageAlt:{
      type: String,
      default: ""
    }
  },
  data () {
    return {
      imageRendered: false
    }
  },
  methods: {
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';
.jc-img {
  width: auto;
  height: 60px;

  @media screen and (max-width: 700px) {
    height: 50px;
  }

  @media screen and (max-width: 400px) {
    height: 40px;
  }
}
</style>
