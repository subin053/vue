<script setup>
    import tire from './tire.vue';
    const page =' history'      ;
</script>

<template>
    <div class="front-wheel">
        <span :id="page"> Front wheel</span>
        <tire color="blue">  </tire>
    </div>
</template>

<style scoped>
    .front-wheel{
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