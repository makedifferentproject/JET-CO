<template>
  <q-btn
    rounded
    :label="company.name"
    color="primary"
    text-color="black"
    size="sm"
    :to="{ name: 'company_show', params: { slug: company.slug, id: company.id } }"
  />
</template>

<script>
export default {
  name: 'AircraftShowHeadCompany',
  props: {
    company: {
      type: Object,
      required: true
    }
  }
}
</script>
