<script setup>
const routers =[ 'compnent', 'pg98', 'pg103', 'ms1','pg108',
  'pg110']

</script>

<template>
<div>
  <nav>
    <router-link v-for="item in router" :to="`/${item}`" :key="item">{{ item }}</router-link>
    <router-link to="/component">컴포넌트</router-link>
    <router-link to="/pg98">page-98.vue</router-link>
    <router-link to="/pg103">page-103.vue</router-link>
    <router-link to="/ms1">mission1.vue</router-link>
    <router-link to="/pg108">page108</router-link>
  </nav>
  <main>
    <RouterView/>
  </main>
</div>
</template>

<style scoped>

</style>