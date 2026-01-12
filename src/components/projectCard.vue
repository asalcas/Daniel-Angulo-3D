<script setup lang="ts">
import type { Project } from "../interfaces/projects.ts";

defineProps<{
    project: Project;
}>();
</script>
<template>
    <div class="bg-grayelements p-3 w-75 h-130 rounded-2xl">
        <img
            :src="project.cover.small_square_url"
            alt="project_img"
            class="rounded-2xl drop-shadow-xl"
        />
        <div class="w-full mt-3 rounded-xl">
            <h2 class="text-2xl font-bold">
                {{ project.title.toUpperCase() }}
            </h2>
            <p class="mt-2">{{ project.description }}</p>
        </div>
    </div>
</template>
