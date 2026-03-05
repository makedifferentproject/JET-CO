<template>
  <div class="relative-position">
    <div
      class="my-reservation-ticket jc-container shadow-2 q-py-sm q-px-md  row q-col-gutter-sm items-center cursor-pointer"
      v-ripple
      @click="
        $router.push({
          name: routeName,
          params: { id: idReservation }
        })
      "
    >
      <div class="jc-item col-12 col-sm-2 col-md-3 jc-img q-pt-none">
        <q-img
          v-if="company.logo"
          :src="$store.state.baseAssetUrl + company.logo.imageName"
          style="max-width:200px"
          :alt="company.name"
          :srcset="getSrcset(company.logo)"
          sizes="200px"
        />
      </div>
      <div class="jc-item col-5 offset-1 offset-sm-0 col-sm-3 q-pt-none">
        <div class="jc-text-muted">
          {{ $t("aircraft.model.modelFullName") }}
        </div>
        <div class="text-uppercase">
          <p class="q-mb-none ltsp-xs text-weight-medium ellipsis">
            {{ aircraft.model.modelFullName }}
          </p>
        </div>
      </div>
      <div class="jc-item col-5 offset-1 offset-sm-0 col-sm-3 q-pt-none">
        <div class="ellipsis jc-text-muted">
          {{ $t("aircraft.registrationNumber") }}
        </div>
        <div class="text-uppercase">
          <p class="q-mb-none ltsp-xs text-weight-medium ellipsis">
            {{ aircraft.registrationNumber }}
          </p>
        </div>
      </div>
      <div class="jc-item col-12 col-sm-4 col-md-3 q-pt-none">
        <my-reservation-ticket-status
          :status="status"
          :price="price"
          :iriReservation="iriReservation"
        />
      </div>
    </div>
  </div>
</template>

<script>
import srcsetMixin from 'mixins/srcsetMixin'
import MyReservationTicketStatus from 'components/MyReservationTicketStatus'

export default {
  name: 'MyReservationTicket',
  mixins: [
    srcsetMixin
  ],
  components: {
    MyReservationTicketStatus
  },
  computed: {
    routeName () {
      return this.typeFlight === 'empty_legs' ? 'user_empty_leg_show' : 'user_reservation_show'
    }
  },
  props: {
    company: {
      type: Object,
      required: true
    },
    aircraft: {
      type: Object,
      required: true
    },
    status: {
      type: String,
      required: true
    },
    price: {
      type: Number
    },
    idReservation: {
      type: Number,
      required: true
    },
    iriReservation: {
      type: String,
      required: true
    },
    typeFlight: {
      type: String,
      required: true
    }
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';
.my-reservation-ticket {
  background-color: #fff;
  margin: 0 0 10px;
  border-radius: 5px;
}

.jc-container {
  @media screen and (min-width: $breakpoint-xs) {
    flex-wrap: nowrap;
  }

  .jc-item.jc-img {
    text-align: center;

    @media screen and (min-width: $breakpoint-xs) {
      text-align: left;
    }
  }
}
</style>
