<template>
  <div>
    <q-img
      v-if="company.logo"
      :src="$store.state.baseAssetUrl + company.logo.imageName"
      class="jc-company-logo"
      :class="[hasDetails ? 'cursor-pointer' : '']"
      :alt="company.name"
      position="left 50%"
      :srcset="getSrcset(company.logo)"
      sizes="(max-width: 320px) 80px, 200px"
      @click="showDialog"
      fit="contain"
      style="max-height:60px"
    />
    <base-company-details-dialog :company="company" :showDetails="showDetails" :hasAnyPdf="hasAnyPdf" v-if="hasDetails" @close="showDetails = false"></base-company-details-dialog>

  </div>
</template>

<script>
import srcsetMixin from 'mixins/srcsetMixin'
import companyDetailsDialogMixin from 'mixins/companyDetailsDialogMixin'

export default {
  name: 'BaseLegLogoCompany',
  mixins: [
    companyDetailsDialogMixin,
    srcsetMixin
  ],
  props: {
    company: {
      required: true,
      type: Object
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.jc-company-logo
  max-height 17px

  @media screen and (min-width: $breakpoint-xs)
    max-height 40px

  @media screen and (min-width: $breakpoint-md)
    max-height 50px

.jc-company-logo img{
  object-fit: contain;
}
</style>
