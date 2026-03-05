<template>
  <div>
    <form @submit.prevent>
      <slot />
    </form>
  </div>
</template>

<script>
export default {
  name: 'LiveQuoteFormWrapperThree',
  data () {
    return {}
  }
}
</script>
