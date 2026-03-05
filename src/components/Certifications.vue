<template>
  <div class="flex">
    <certifications-item
      v-for="certification in certifications"
      :key="certification['@id']"
      :certification="certification"
      :height="heightItem"
    />
  </div>
</template>

<script>
import CertificationsItem from 'components/CertificationsItem'
export default {
  name: 'Certifications',
  components: {
    CertificationsItem
  },
  props: {
    certifications: {
      type: Array,
      required: true,
      validator: function (value) {
        return value.length > 0
      }
    },
    heightItem: {
      type: String
    }
  }
}
</script>
