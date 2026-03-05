import { get } from 'lodash'
export default {
  computed: {
    hasDetails () {
      return get(this.company, 'translations.en.profile') || this.hasAnyPdf
    },
    hasAnyPdf () {
      return !!((this.company.insuranceCertificate || this.company.salePolicyPdf || this.company.AOCCertificate))
    }
  },
  data () {
    return {
      showDetails: false
    }
  },
  methods: {
    showDialog () {
      if (this.hasDetails) {
        this.showDetails = true
      }
    }
  }
}
