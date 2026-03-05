<template style="position:relative">

  <show-header-wrapper
    :title="company.name"
    :company="company"
    :img-src="
      airline.bannerPicture
        ? $store.state.baseAssetUrl + airline.bannerPicture.imageName
        : null
    "
  >
    <div
      class="flex justify-between no-wrap q-mt-md q-gutter-sm slotWrapper"
    >
      <div>
        <company-show-head-address
          v-if="company.city || company.country"
          :company="company"
          class="address"
        />
        <div
          class="flex q-gutter-md q-mt-sm items-center no-wrap"
          v-if="company.operatedBy || company.AOCNumber"
        >
          <div>
            <q-icon
              name="img:/statics/artboard.png"
              style="font-size:18px"
            />
          </div>
          <div>
            <div v-if="company.operatedBy"><span class="">{{ $t("label.operated_by") }}:</span> {{ company.operatedBy }}</div>
            <div v-if="company.AOCNumber"><span class="">{{ $t("label.aoc") }}:</span> {{ company.AOCNumber }}</div>
          </div>
        </div>
      </div>
      <div class="flex column q-gutter-y-xs">
        <company-show-head-email :email="company.email" />
        <company-show-head-phone
          v-if="company.phoneNumber"
          :phone-number="company.phoneNumber"
        />
        <company-show-head-whatsapp
          v-if="company.whatsappPhone"
          :whatsapp-phone="company.whatsappPhone"
        />
        <company-show-head-website
          :website-url="company.websiteUrl"
          v-if="company.websiteUrl"
        />
      </div>
    </div>
  </show-header-wrapper>
</template>

<script>
import CompanyShowHeadAddress from 'components/CompanyShowHeadAddress'
import CompanyShowHeadEmail from 'components/CompanyShowHeadEmail'
import CompanyShowHeadPhone from 'components/CompanyShowHeadPhone'
import CompanyShowHeadWhatsapp from 'components/CompanyShowHeadWhatsapp'
import CompanyShowHeadWebsite from 'components/CompanyShowHeadWebsite'
import ShowHeaderWrapper from 'components/ShowHeaderWrapper'

export default {
  name: 'AirlineShowHead',
  props: {
    company: {
      type: Object,
      required: true
    },
    airline: {
      type: Object,
      required: true
    }
  },
  components: {
    CompanyShowHeadAddress,
    CompanyShowHeadEmail,
    CompanyShowHeadPhone,
    CompanyShowHeadWhatsapp,
    CompanyShowHeadWebsite,
    ShowHeaderWrapper
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';

.slotWrapper {
  @media screen and (max-width: 450px) {
    display: block;
  }
}

.tourtitle{
  position: absolute;
  top: 0;
  left: 0;
  width: 820px;
  right: 0;
  margin: auto;
  padding: 1rem;
  max-width: 100%;

  @media screen and (max-width: $breakpoint-xs) {
    padding: 0rem;
  }
}

.address {
  max-width: 350px;

  @media screen and (max-width: 600px) {
    max-width: 250px;
  }
}
</style>
