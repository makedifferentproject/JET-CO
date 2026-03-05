<template>
  <div style="position:relative">
    <div class="relative-position">
      <q-img
        v-if="imgSrc"
        :src="imgSrc"
        width="100%"
        :ratio="177 / 53"
        alt="company banner"
      />

      <q-img
        v-else
        src="/statics/baner_1000w.png"
        srcset="/statics/banner_1000w.png 1000w,
             /statics/banner_1750w.png 1750w,
             /statics/banner_2500w.png 2500w"
        sizes="(max-width: 800px) 100vw,
            800px"
        width="100%"
        :ratio="177 / 53"
        alt="company banner"
      />

      <h1
        class="absolute-bottom-right text-uppercase bg-black text-white gt-xs text-body1 q-my-none topTitle"
      >
        {{ title }}
      </h1>
    </div>

    <div
      class="flex q-gutter-x-md items-center q-px-md bottomWrapper"
    >
      <div class="relative-position flex q-gutter-x-sm items-center justify-between">
        <router-link :to="{
            name: 'company_show',
            params: { slug: company.slug , id: company.id }
          }">
          <img
            v-ripple:grey
            class="cursor-pointer image"
            v-lazy="$store.state.baseAssetUrl + logo.imageName"
            :alt="title + '\'s logo'"
            :srcset="getSrcset(logo)"
            width="162px"
            sizes="162px"
          />
        </router-link>
        <h1 class="text-uppercase bg-black text-white lt-sm q-py-sm q-px-md text-body1 q-my-none">
          {{ title }}
        </h1>
      </div>

      <div class="slotWrapper">
        <slot />
      </div>
    </div>
  </div>
</template>

<script>
import srcsetMixin from 'mixins/srcsetMixin'

export default {
  name: 'ShowHeaderWrapper',
  props: {
    background: {
      type: Object
    },
    title: {
      type: String,
      required: true
    },
    company: {
      type: Object,
      required: true
    },
    imgSrc: {
      type: String
    }
  },
  mixins: [
    srcsetMixin
  ],
  computed: {
    logo () {
      return this.company.logo
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.slotWrapper {
  flex: 1 0 0%;
}

.topTitle {
  font-size: 25px;
  letter-spacing: 0.1em;
  padding: 10px 50px;
  bottom: -10px;
}

.image {
  max-width: 162px;

  // bottom:10px
  @media screen and (max-width: 767px) {
    bottom: 0;
    margin-top: 10px;
  }
}

.bottomWrapper {
  @media screen and (max-width: 767px) {
    display: block;
  }
}
</style>
