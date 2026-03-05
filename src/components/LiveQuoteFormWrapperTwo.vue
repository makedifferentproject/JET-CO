<template>
  <div>
    <form @submit.prevent>
      <slot />
    </form>
  </div>
</template>

<script>
export default {
  name: 'LiveQuoteFormWrapperTwo',
  data () {
    return {}
  }
}
</script>
