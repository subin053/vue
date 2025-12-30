<script setup>
import {reactive} from 'vue';
const state = reactive( () => {
    player: 'kim'
})
</script>

<template>
<h3>page123</h3>
<div>
    <!-- 단방향 데이터 바인딩-->
    <div>{{ state.player }}</div>
    <div><input type="text" :value="state.player"></div>
    <!-- 양방향 데이터 바인딩-->
    <div>{{ state.player }}</div>
    <div><input type="text" v-model="state.name"></div>
</div>
</template>

<style scoped>

</style>