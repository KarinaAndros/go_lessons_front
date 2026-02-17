export const useWeather = () => {
  const config = useRuntimeConfig()
  const weather = ref(null)
  const loading = ref(false)

  const fetchWeather = async (city: string) => {
    loading.value = true
    try {
      const data = await $fetch(`${config.public.weatherApiBase}/weather`, {
        query: {
          q: city,
          appid: config.public.weatherApiKey,
          units: 'metric',
          lang: 'ru'
        }
      })
      if (data) weather.value = data
    } catch (err) {
      console.error('Ошибка при загрузке погоды:', err)
    } finally {
      loading.value = false
    }
  }

  return { weather, loading, fetchWeather }
}
