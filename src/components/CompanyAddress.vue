<template>
  <!-- this component is used to inject programmatically address in info window of google map markers. so dont't put any quasar class, because, it won't work -->
  <div>
    <div v-if="company.address">{{company.address}}</div>
    <div v-if="company.city || company.zipCode">
      <span v-if="company.zipCode">{{company.zipCode}} </span>
      <span v-if="company.city">{{company.city}}</span>
    </div>
    <div v-if="company.country || company.addressRegion">
      <span v-if="company.addressRegion">{{company.addressRegion.name}}, </span>
      <span v-if="company.country">
        {{countryName}}
      </span>
    </div>

  </div>
</template>

<script>
export default {
  name: 'CompanyAddress',
  props: {
    company: {
      type: Object,
      required: true
    }
  },
  computed: {
    countryName(){
      if(typeof this.$transFromApi != "undefined"){
        return this.$transFromApi(this.company.country, 'name')
      }
      return this.company.country.translations["en"].name
    }
  }
}
</script>
