<script setup>
    const students = [
{ name: '수영', present: true },
{ name: '준하', present: false },
{ name: '가은', present: false },
{ name: '수빈', present: true },
{ name: '예림', present: false },
{ name: 'Jun2', present: true }
];

</script>

<template>
<h3> mission1 </h3>
<div v-for=" item in students" >{{ item.name }} <span v-if=" item.present">출석</span> <span v-else>결석</span></div>
<div v-if="loading">로딩중</div>

</template>

<style scoped>

</style>