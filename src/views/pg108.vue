<script setup>
    const pop = message => alert(message);
    const test = () => alert('테스트');

</script>

<template>
<h3>page108</h3>
<button v-on:click="pop('hello')">hello</button>
<button v-on:click=" pop('안녕')"> 안녕</button>
<button v-on:click="test"> test</button>
</template>

<style scoped>

</style>