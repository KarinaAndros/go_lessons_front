<script setup lang="ts">
const city = ref('Москва')
const { weather, loading, fetchWeather } = useWeather()
onMounted(() => fetchWeather(city.value))
</script>

<template>
  <div class="p-8">
    <h1 class="text-2xl font-bold mb-4">Прогноз погоды для трипа</h1>
    
    <div class="flex gap-2 mb-6">
      <input 
        v-model="city" 
        class="border p-2 rounded" 
        placeholder="Введите город"
        @keyup.enter="fetchWeather(city)"
      />
      <button 
        @click="fetchWeather(city)" 
        :disabled="loading"
        class="bg-blue-500 text-white px-4 py-2 rounded"
      >
        {{ loading ? 'Загрузка...' : 'Узнать' }}
      </button>
    </div>

    <div v-if="weather" class="bg-blue-50 border p-6 rounded-xl shadow-sm">
      <h2 class="text-xl">{{ weather.name }}, {{ weather.sys.country }}</h2>
      <div class="flex items-center">
        <img :src="`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`" />
        <span class="text-4xl font-bold">{{ Math.round(weather.main.temp) }}°C</span>
      </div>
      <p class="capitalize text-gray-600">{{ weather.weather[0].description }}</p>
      <p class="text-sm mt-2">Влажность: {{ weather.main.humidity }}%</p>
    </div>
  </div>
</template>
