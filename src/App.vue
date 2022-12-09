<script setup>
import { ref, watch } from 'vue'
import {translateNumber}  from './NumberToString'
const number = ref(1001001)
const numberString = ref(translateNumber(number.value))

watch(number, (newNumber) => {
   numberString.value = translateNumber(newNumber)
});
</script>

<template>
<div class="flex h-screen justify-center items-center">
  <div class="w-full px-2 md:px-0 md:w-1/4">
      <input type="number" placeholder="1" v-model="number" min="0" step="1" class="text-right font-sans block text-lg leading-5 w-full py-2 px-3 border-2 border-black text-black rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-gray-300 focus:border-black dark:text-slate-400 dark:placeholder:text-slate-600 dark:bg-black dark:border-white dark:focus:ring-gray-700 dark:focus:border-white">
      <div class="mt-2 text-2xl">{{numberString}}</div>
  </div>
</div>
</template>