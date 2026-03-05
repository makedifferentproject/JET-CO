<template>

  <div class="flex flex-center">

    <div class="q-col-gutter-none jc-btn-toggle row justify-center items-center">
      <div
        class="type-aircraft-item col-3"
        @click="select('private_jet')"
      >
        <q-img
          class="jc-image"
          :src="require(`assets/ico2.png`)"
        />

        <transition
          appear
          enter-active-class="animated fadeIn"
          leave-active-class="animated fadeOut"
        >
          <q-img
            class="jc-image yellow-round"
            :src="require(`assets/yellow-round.svg`)"
            v-if="type === 'private_jet'"
            spinner-color="transparent"
          />
        </transition>
      </div>
      <div class="col-1">
        <div class="text-center text-uppercase q-px-sm q-pt-sm">
          {{ $t("preposition.or") }}
        </div>
      </div>
      <div
        class="type-aircraft-item col-3"
        @click="select('helicopter')"
      >
        <q-img
          class="jc-image"
          :src="require(`assets/ico1.png`)"
        />
        <transition
          appear
          enter-active-class="animated fadeIn"
          leave-active-class="animated fadeOut"
        >
          <q-img
            class="jc-image yellow-round"
            basic
            :src="require(`assets/yellow-round.svg`)"
            v-if="type === 'helicopter'"
            spinner-color="transparent"
          />
        </transition>
      </div>
      <div class="col-1">
        <div class="text-center text-uppercase q-px-sm q-pt-sm">
          {{ $t("preposition.or") }}
        </div>
      </div>
      <div
        class="type-aircraft-item col-3"
        @click="select('other')"
      >
        <q-img
          class="jc-image"
          :src="require(`assets/ico3.png`)"
        />
        <transition
          appear
          enter-active-class="animated fadeIn"
          leave-active-class="animated fadeOut"
        >
          <q-img
            class="jc-image yellow-round"
            basic
            :src="require(`assets/yellow-round.svg`)"
            v-if="type === 'other'"
            spinner-color="transparent"
          />
        </transition>
      </div>

    </div>
  </div>
</template>

<script>
export
default {
  name: 'LiveQuoteTypeAircraftTwo',
  props: {
    type: {
      type: String,
      required: true
    }
  },
  methods: {
    select (type) {
      this.$emit('input', type)
    }
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';
.jc-btn-toggle :deep(){
  .q-focus-helper {
    display: none;
  }

  &:hover {
    background: none;
  }

  .type-aircraft-item {
    position: relative;
    cursor: pointer;

    .jc-image {
      max-width: 100%;
      width: 170px;
      z-index: 2;

      &.yellow-round {
        position: absolute;
        width: 60%;
        top: -5%;
        left: 21%;
        z-index: 1;

        &.helicopter {
          left: 25%;
        }
		&.other {
          left: 25%;
        }
      }
    }
  }
}
</style>
