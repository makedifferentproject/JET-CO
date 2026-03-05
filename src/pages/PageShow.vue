<template>
  <q-page padding>
    <!-- content -->
    <div class="row" v-if="page">
      <div class="col-12 col-sm-10 offset-sm-1 col-md-8 offset-md-2 col-lg-6 offset-lg-3 col-xl-4 offset-xl-4">
        <h1 class="text-h5 text-center">{{ title }}</h1>
        <div v-html="content"></div>
      </div>
    </div>
    <q-inner-loading :showing="true" v-else>
      <q-spinner
        size="100px"
        color="black"
        class="z-max"
      />
    </q-inner-loading>
</q-page>
</template>

<script>
export default {
  name: 'PageShow',
  preFetch ({ store, currentRoute, redirect }) {
    return store.dispatch('fetchItem', {
      url: '/api/static_contents/' + currentRoute.params.slug,
      commit: {
        property: 'page.current'
      }
    })
    .catch(() => {
      redirect('/')
    })
  },
  async created () {
    if (typeof window !== 'undefined') {
      await this.$store.dispatch('fetchItem', {
        url: '/api/static_contents/' + this.$route.params.slug,
        commit: {
          property: 'page.current'
        }
      })
      .catch(() => {
        this.$router.push('/')
      })
    }
  },
  computed: {
    page () {
      return this.$store.state.page.current
    },
    title () {
      // return this.$t('title.about_us')
      // console.log("%c===DEBUG===","color:lime");
      // console.log("%c===STORE STATE===","color:red");
      // console.log(this.$store.state);
      return this.$transFromApi(this.page, 'title')
    },
    content () {
      return this.$transFromApi(this.page, 'content')
    }
  },
  meta () {
    return {
      title: this.title + this.$store.getters['meta/appendedTitle']
    }
  }
}
</script>

<style>
</style>
