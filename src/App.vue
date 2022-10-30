<script setup>
import { ref, watch } from 'vue'
import {singleNumbers, tens, exceptions, translateNumber}  from './translations'

console.log(singleNumbers)
const number = ref(1000)
const numberString = ref(translateNumber(number.value))

watch(number, (newNumber) => {
   numberString.value = translateNumber(newNumber)
});
</script>

<template>
  <div>
    <div>
      <input type="number" v-model="number" min="0" step="1"/>
    </div>
    <div>
      <span>{{numberString}}</span>
    </div>  
  </div>
</template>