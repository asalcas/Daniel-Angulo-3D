<script setup lang="ts">
import navBar from "./components/navBar.vue";
import stack_div from "./components/stackDiv.vue";
import heroSection from "./components/heroSection.vue";
import projectsComponent from "./components/projectsComponent.vue";
</script>

<template>
    <body>
        <navBar></navBar>
        <div
            class="relative w-90 h-78 rounded-full blur-[120px] bg-[#355CDF] -mt-60 z-[-1] justify-self-center sm:w-6xl"
        ></div>
        <heroSection></heroSection>
        <stack_div></stack_div>
        <projectsComponent></projectsComponent>
    </body>
</template>
