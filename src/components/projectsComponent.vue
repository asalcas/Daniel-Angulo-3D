<script setup lang="ts">
import { onMounted, ref } from "vue";
import projectCard from "./projectCard.vue";
import type { Project } from "../interfaces/projects";
const url = "http://localhost:3000/api/sync"; // URL de la api
console.log(url);

const projects = ref<Project[]>([]);

onMounted(async () => {
    try {
        const response = await fetch(url);

        if (response.ok) {
            const data = await response.json();
            projects.value = data.data.slice(0, 3);
            console.log(data);
        }
    } catch (error) {
        console.error(error);
    }
});
</script>
<template>
    <div class="text-center">
        <div>
            <h3 class="font-bold text-4xl text-whitefonts">LASTEST PROJECTS</h3>
            <div
                class="p-10 flex flex-wrap mt-8 justify-center content-center lg:gap-5"
            >
                <projectCard
                    v-for="project in projects"
                    :key="project.id"
                    :project="project"
                ></projectCard>
            </div>
        </div>
    </div>
</template>
