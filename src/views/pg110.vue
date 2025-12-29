<script setup>
    import{ ref} from 'vue';
    let pushup = 0;
    let situp =0;

    const refpushup = ref(0);
    const refsitup = ref(0);
    const increasepushup= () => console.log(`pushup:${++pushup}`)
    const increasesitup= () => console.log(`situp:${++situp}`)

</script>

<template>
<h3>page110</h3>
<h3>체력검사</h3>
<br>
<hr>
<ul>
    <li id="pushup">팔굽{{ pushup }}</li>
    <li id="situp">윗몸{{ situp }}</li>
</ul>
<hr>
<br>
<button @click="increasepushup">팔굽증가</button>
<button @click="increasesitup">윗몸증가</button>
</template>

<style scoped>

</style>