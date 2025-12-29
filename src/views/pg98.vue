<script setup>
let loading = false;
const parent = 'fruits abc';
const child = 'item';

const visivle ={ fruit: true}
const hidden = { fruit: false}
/* class바인딩과 배열의 조합은 배열의 아이템이 무조건 추가가 되지만
class바인딩과 객체의 조합은 객체의 속성마다 추가가될지 무시할지 결정할수있다
속성명이 boolean (속성명을 클래스값으로 false면 무시 true면 추가)
*/

const rect = {
    backgroundColor: 'red',
    width: '200px',
    height : '100px'
};
</script>

<template>
<h1>page-98</h1>
<input type="text" placeholder="id" :readonly="loading">
<input type="password" placeholder="pw" :readonly="loading">
<button :disabled="loading">로그인</button>
<hr>
<ul :class="parent" class="fruit">
    <li :class="child">사과</li>
    <li :class="child">바나나</li>
    <li :class="child">딸기</li>
    <li :class="child">배</li>
</ul>
<div :style="rect"></div>

</template>

<style scoped>

</style>