<!-- 로직담당 -->
<script setup>
    import FrontWheel from '@/components/FrontWheel.vue';
    import rearwheel from '@/components/rearwheel.vue';
    const message = 'there';
    const message2 = {
    name: 'kim',
    age:20
    };
</script>

<!-- 화면 담당 -->
<template>
    <div>hello{{ message2.name }}</div>
    <div>hello{{ message }}</div>
    <div>
    <span> hello</span>
    <span v-text="message"></span><!-- v-로 시작하는 속성을 디렉티브 vue문법-->
    </div>
    <front-wheel></front-wheel>
    <rearwheel></rearwheel>
</template>


<!--
컴포넌트(component): 재사용 가능한 요소
쉽게 생각해 자동차 부품이라고 봐도된다.
-->