<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query'
import { getUsersPosts } from '@/services'
import UserPost from '@/components/UserPost/index.vue'
const { data } = useQuery({
  queryKey: ['usersPosts'],
  queryFn: getUsersPosts,
})
</script>

<template>
  <div>
    <h1>You did it!</h1>
    <UserPost :posts="data ?? []" />
  </div>
</template>

<style scoped></style>
