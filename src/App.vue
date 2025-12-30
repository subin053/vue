<script setup>
import {globalState} from './globalstate';

</script>

<template>
<div>
  <nav>
    <router-link v-for="item in globalState" :to="`/${item}`" :key="item">{{ item }}</router-link>
    <router-link to="/component">컴포넌트</router-link>
    
  </nav>
  <main>
    <RouterView/>
  </main>
</div>
</template>

<style scoped>

</style>