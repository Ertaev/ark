<script setup>
import Loader from "./components/ui/Loader.vue";
import Header from "./components/Header.vue";
import Home from "./pages/Home.vue";

import { onMounted } from "vue";

import { useDataStore } from "@/composables/useDataStore";
import Error from "./components/ui/Error.vue";

const store = useDataStore();

onMounted(() => store.getData());
</script>

<template>
	<Loader v-if="store.loading" />

	<template v-else>
		<Header />

		<Error v-if="store.error" :error="store.error" />

		<Home v-else />
	</template>
</template>
