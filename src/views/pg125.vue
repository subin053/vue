<script setup>
import {reactive} from 'vue'
const state = reactive({
    form: {
        id: '',
        pw:''
    }
})
const login =() => alert(`${state.form.id}님 환영합니다!`);
const alarm = () => alert("아이디 패스워드를 작성해주세요");
</script>

<template>
<h3>page125</h3>
<form @submit.prevent="state.form.id ? login(): alarm()" >
    <!--prevent : 원래 submit에서 하는 작업을 막는다 -->
    <input type="text" placeholder="아이디" v-model="state.form.id">
    <input type="password" placeholder ="패스워드" v-model="state.form.pm">
    <button>로긴</button>
</form>
</template>

<style scoped>

</style>