<template>
  <q-dialog
    v-model="show"
    @hide="$emit('close')"
  >
    <q-card>
      <q-card-section class="text-h6">
        <q-img
          v-if="company.logo"
          :src="$store.state.baseAssetUrl + company.logo.imageName"
          :alt="company.name"
          :srcset="getSrcset(company.logo)"
          sizes="(max-width: 320px) 80px, 200px"
          style="max-width:180px"
        />
      </q-card-section>
      <q-card-section
        v-html="description"
        v-if="description"
      ></q-card-section>
      <q-card-section v-if="hasAnyPdf">
        <q-list
          bordered
          dense
        >
          <q-item
            clickable
            v-ripple
            v-for="pdf in downloads"
            :key="pdf.name"
            @click="openPdf(pdf.pdfName)"
          >
            <q-item-section avatar>
              <q-icon
                color="grey"
                size="1.6rem"
                name="picture_as_pdf"
              />
            </q-item-section>
            <q-item-section>{{$t('company.pdfs.' + pdf.name)}}</q-item-section>
          </q-item>
        </q-list>
      </q-card-section>

      <q-card-actions align="right">
        <q-btn
          unelevated
          :label="$t('actions.close')"
          flat
          text-color="black"
          v-close-popup
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script>
import { openURL } from 'quasar'
import srcsetMixin from 'mixins/srcsetMixin'

export default {
  name: 'BaseCompanyDetailsDialog',
  mixins: [
    srcsetMixin
  ],
  props: {
    company: {
      required: true,
      type: Object
    },
    showDetails: {
      required: true,
      type: Boolean
    },
    hasAnyPdf: {
      required: true,
      type: Boolean
    }
  },
  computed: {
    description () {
      return this.$transFromApi(this.company, 'profile')
    },
    downloads () {
      let a = []
      for (let i = 0; i < this.pdfs.length; i++) {
        if (this.company[this.pdfs[i]]) {
          a.push({
            name: this.pdfs[i],
            pdfName: this.company[this.pdfs[i]].pdfName
          })
        }
      }
      return a
    }
  },
  watch: {
    showDetails () {
      this.show = this.showDetails
    }
  },
  data () {
    return {
      show: false,
      pdfs: [
        'salePolicyPdf',
        'insuranceCertificate',
        'AOCCertificate'
      ]
    }
  },
  methods: {
    openPdf (pdfName) {
      openURL(this.$store.state.basePdfUrl + pdfName)
    }
  }
}
</script>

<style>
</style>
