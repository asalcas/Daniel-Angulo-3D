<script setup lang="ts">
import type { Project } from "../interfaces/projects.ts";
defineProps<{
    project: Project;
}>();
</script>
<template>
    <div class="p-3 w-75 h-90 justify-items-center relative group">
        <img
            :src="project.cover.small_square_url"
            alt="project_img"
            class="rounded-2xl drop-shadow-md opacity-85 drop-shadow-black group-hover:drop-shadow-xl group-hover:drop-shadow-black transition ease-in-out group-hover:opacity-100"
        />
        <div
            class="absolute inset-0 flex items-end justify-center w-full mt-3 rounded-xl"
        >
            <h2
                class="text-2xl quote font-black text-black mb-4 -translate-y-10 opacity-0 transition ease-in-out group-hover:opacity-100 group-hover:-translate-y-1 group-hover:text-whitefonts"
            >
                {{ project.title.toUpperCase() }}
            </h2>
        </div>
    </div>
</template>
