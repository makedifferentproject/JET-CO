<template>
  <div
    class="q-pb-md q-px-md wrapper"
  >
    <div class="flex q-gutter-md items-center justify-center">
      <company-show-certificates-item
        v-if="company.AOCCertificate"
        :label="$t('company.pdfs.AOCCertificate')"
        :link="company.AOCCertificate.pdfName"
      />
      <company-show-certificates-item
        v-if="company.insuranceCertificate"
        :label="$t('company.pdfs.insuranceCertificate')"
        :link="company.insuranceCertificate.pdfName"
      />
      <company-show-certificates-item
        v-if="company.salePolicyPdf"
        :label="$t('company.pdfs.salePolicyPdf')"
        :link="company.salePolicyPdf.pdfName"
      />
    </div>
  </div>
</template>

<script>
import CompanyShowCertificatesItem from 'components/CompanyShowCertificatesItem'
export default {
  name: 'CompanyShowCertificates',
  components: {
    CompanyShowCertificatesItem
  },
  props: {
    company: {
      type: Object,
      required: true
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.wrapper {
  background: #F9F9F9;

  .operatedBy {
    max-width: 212px;
  }
}
</style>
