<script setup>
    import tire from './tire.vue';  
</script>

<template>
    <div class="rear-wheel">
        <span>rear-wheel</span>
        <tire color="yellow"></tire>
    </div>
</template>

<style scoped>
    .rear-wheel{
        border: 1px solid black;
        border-radius: 50%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        width: 150px;
        height: 150px;
    }
</style>