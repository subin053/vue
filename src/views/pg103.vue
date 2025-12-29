<script setup>
let loading = true;
const fruits = ['',  'apple', 'banana', 'pear', 'pear', 'pear','pear','pear']
</script>

<template>
<h3>page103</h3>
<!-- v-if 디렉티브 -->
<div v-if="loading">로딩중</div>
<div v-else>로딩완료</div>
<div>{{ loading ? '로딩중': '로딩완료' }}</div>

<hr>
<div v-show="loading"> 로딩중</div>
<div v-show="!loading"> 로딩완료</div>
<hr>
<!-- v-for사용할때는 항상 key속성을 주셔야하며 유일값이어야한다 -->
<div v-for="(item,idx) in fruits" :key="item" >{{idx}} {{item }}</div>
</template>

<style scoped>

</style>