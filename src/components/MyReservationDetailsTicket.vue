<template>
  <div class="relative-position">
    <q-img
      :src="
        isLessThanSm
          ? '/statics/ticket_mobile.jpg'
          : '/statics/ticket_desktop.jpg'
      "
    />
    <div
      class="text-uppercase"
      :class="
        isLessThanSm
          ? 'absolute-top-right q-pr-sm q-pt-xs text-caption'
          : 'absolute-top-left q-pl-lg q-pt-md'
      "
      :style="isLessThanSm ? 'padding-top:2px' : ''"
    >
      {{ $t("typeFlight." + reservation.typeFlight) }}
    </div>
    <div
      class="jc-logo-container absolute"
      :class="isLessThanSm ? 'q-pl-md q-pb-md' : 'q-pt-sm q-pr-md row'"
      :style="isLessThanSm ? 'bottom:0' : 'top:0;right:0'"
    >
      <q-img src="/statics/logo/black_logo.png" class="jc-logo" />
    </div>
    <div
      class="jc-band row full-width absolute-center justify-around items-center no-wrap"
    >
      <div v-if="reservation.client.firstName || reservation.client.lastName">
        <div class="text-grey">{{ $t("label.name") }}</div>
        <div class="jc-name text-uppercase text-white ellipsis">
          {{ reservation.client.firstName }} {{ reservation.client.lastName }}
        </div>
      </div>
      <div class="q-ml-xs">
        <div class="text-grey">{{ $t("label.dateDeparture") }}</div>
        <div class="jc-date text-white ellipsis">
          {{ reservation.legs[0].dateLegTranslated[$i18n.locale] }}
        </div>
      </div>
      <div class="text-white gt-xs">#{{ reservation.id }}</div>
    </div>
    <div
      class="full-width absolute row justify-center gt-xs"
      style="bottom: 5px"
    >
      <img
        v-if="reservation.ownedBy.logo"
        :src="$store.state.baseAssetUrl + reservation.ownedBy.logo.imageName"
        class="jc-company"
        :alt="reservation.ownedBy.name"
        :class="[hasDetails ? 'cursor-pointer' : '']"
        @click="showDialog"
      />
      <base-company-details-dialog
        :company="company"
        :showDetails="showDetails"
        :hasAnyPdf="hasAnyPdf"
        v-if="hasDetails"
        @close="showDetails = false"
      ></base-company-details-dialog>
    </div>
    <div
      class="lt-sm absolute-top-left q-pl-xl q-ml-md text-caption"
      :style="isLessThanSm ? 'padding-top:2px' : ''"
    >
      #{{ reservation.id }}
    </div>
  </div>
</template>

<script>
import companyDetailsDialogMixin from 'mixins/companyDetailsDialogMixin'

export default {
  name: 'MyReservationDetailsTicket',
  mixins: [companyDetailsDialogMixin],
  computed: {
    isLessThanSm () {
      return this.$q.screen.lt.sm
    },
    company () {
      return this.reservation.ownedBy
    }
  },
  props: {
    reservation: {
      type: Object,
      required: true
    }
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';
.jc-logo-container
  width 100px

  @media screen and (max-width: $breakpoint-xs)
    width 80px

.jc-company
  width auto
  height 75px
  margin-bottom 15px

  @media screen and (max-width: 700px)
    height 60px

.jc-band
  @media screen and (max-width: $breakpoint-xs)
    font-size 0.65rem

  @media screen and (max-width: 400px)
    .jc-name
      max-width 60px
</style>
