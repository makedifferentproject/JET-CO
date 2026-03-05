<template>
  <div style="max-width:100%">

    <div
      v-for="company in companies"
      :key="company.id"
    >
      <!-- inline style because it's injected in google map info window -->
      <a :href="'/companies/'+ company.slug + '/' + company.id" style="color:#000">
        <div
          style="cursor:pointer;text-align:center;margin-bottom:10px;margin-top:10px"
          :data-slug="company.slug"
          :data-id="company.id"
          onclick="window.location.href = '/companies/'+ this.dataset.slug + '/' + this.dataset.id"
          v-if="companies.length === 1"
        >
          <map-info-window-basic-image
            :image="company.logo"
            v-if="company.logo"
            style="max-width:120px"
          />
        </div>
        <!-- onclick="window.location.href = '/companies/'+ this.dataset.slug + '/' + this.dataset.id" -->
        <div
          style="text-transform:uppercase;cursor:pointer"
          :data-slug="company.slug"
          :data-id="company.id"
        >
          <strong>
            <div>
              {{company.name}}
            </div>
          </strong>
        </div>
        <company-address
          :company="company"
          v-if="companies.length === 1"
        />
      </a>
    </div>
  </div>

</template>

<script>
import CompanyAddress from 'components/CompanyAddress'
import MapInfoWindowBasicImage from 'components/MapInfoWindowBasicImage'
export default {
  name: 'MapCompaniesInfoWindow',
  props: {
    companies: {
      type: Array,
      required: true
    }
  },
  components: {
    CompanyAddress,
    MapInfoWindowBasicImage
  }
}
</script>
