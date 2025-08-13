<script setup lang="ts">
import type { GetUserPostResponse } from '@/type'
const props = defineProps<{
  posts: GetUserPostResponse[]
}>()

</script>


<template>
  <div class="post-list">
    <div class="post-card" v-for="post in props.posts" :key="post.id">
      <h2>{{ post.title }}</h2>
      <p>{{ post.body }}</p>
    </div>
  </div>
</template>
