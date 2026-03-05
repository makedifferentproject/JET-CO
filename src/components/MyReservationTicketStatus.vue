<template>
  <div class="jc-status row">
    <p
      v-if="localStatus !== 'Pending'"
      class="non-approved q-mb-none q-py-sm text-uppercase text-weight-bold ltsp-sm"
      :style="{
        'color': color,
        'border-color': color
      }"
    >
      {{ label }}
    </p>
    <q-btn
      v-else-if="!iriReservation.includes('empty_legs')"
      color="jc-yellow"
      text-color="jc-black"
      rounded
      unelevated
      :loading="loading"
      @click.stop="approve"
    >
      <div class="row items-center q-py-xs">
        <div
          class="col-6 text-left"
          v-if="price"
        >
          <div class="jc-quote-label text-white">
            {{ $t("label.quote_available") }}
          </div>
          <div class="text-weight-bold jc-price">
            {{ priceFormatted }}
          </div>
        </div>
        <div class="col-6 row items-center no-wrap q-gutter-xs">
          <q-img
            src="/statics/circle-check.svg"
            style="max-width:20px"
          />
          <div class="jc-approve-label text-caption text-left text-weight-bold">
            {{ $t("actions.approve_the_quote") }}
          </div>
        </div>
      </div>
    </q-btn>
  </div>
</template>

<script>
// import { colors } from 'quasar'

export default {
  name: 'MyReservationTicketStatus',
  props: {
    status: {
      required: true,
      type: String
    },
    price: {
      type: Number
    },
    iriReservation: {
      type: String,
      required: true
    }
  },
  computed: {
    priceConverted () {
      return this.$convertPriceTo(this.price, this.$store.state.currency.current)
    },
    priceFormatted () {
      return this.$n(this.priceConverted, 'currency', this.$store.state.currency.current)
    },
    color () {
      // return colors.getBrand(this.colors[this.localStatus])
      return this.colors[this.localStatus]
    },
    label () {
      if (this.localStatus === 'Client canceled' || this.localStatus === 'Company canceled') {
        return this.$t('reservationStatus.Canceled')
      }
      return this.$t('reservationStatus.' + this.localStatus)
    }
  },
  created () {
    this.localStatus = this.status
  },
  data () {
    return {
      colors: {
        // the colors are hardcoded because, otherwise, it does not work in ssr mode
        Request: '#5486B2',
        Approved: '#FFCF0',
        Confirmed: '#21BA45',
        'Client canceled': '#F44336',
        'Company canceled': '#F44336'
      },
      localStatus: null,
      loading: false
    }
  },
  methods: {
    approve () {
      this.loading = true
      this.$store.dispatch('editItem', {
        url: this.iriReservation,
        payload: {
          status: 'Approved'
        }
      })
        .then(() => {
          this.loading = false
          this.localStatus = 'Approved'
          this.$emit('statusChanged', this.localStatus)
        })
        .catch(() => {
          this.loading = false
          this.$bus.emit('notifyError')
        })
    }
  },
  watch: {
    status () {
      this.localStatus = this.status
    }
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';
.jc-status {
  justify-content: center;
  margin: 0.5rem auto;
  text-align: center;

  .non-approved {
    padding-left: 1.4rem;
    padding-right: 1.4rem;
  }

  @media screen and (max-width: $breakpoint-xs) {
    font-size: 0.6rem;

    .non-approved {
      padding-left: 0.5rem;
      padding-right: 0.5rem;
    }
  }

  @media screen and (min-width: $breakpoint-sm) {
    justify-content: flex-end;
  }

  .jc-price {
    font-size: 1rem;
  }

  .jc-approve-label {
    line-height: 0.9rem;
    font-size: 0.7rem;
  }

  .jc-quote-label {
    font-size: 0.6rem;
    line-height: 0.6rem;
  }

  .non-approved {
    border: 2px solid black;
    border-radius: 20px;
  }
}
</style>
