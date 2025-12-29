<script setup>
    //props 부모 컨포넌트로부터 데이터를 전달받고 싶을때 사용
    const props = defineProps({
        color: String
    });
</script>

<template>
<div :style="{color: props.color}">{{props.color || 'Black'}}  tire</div>
</template>

<style scoped>

</style>