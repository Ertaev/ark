import { ref } from "vue";
import { defineStore } from "pinia";

export const useDataStore = defineStore("dataStore", () => {
	const data = ref(null);
	const loading = ref(false);
	const error = ref(null);

	const getData = async () => {
		loading.value = true;

		try {
			const res = await fetch("https://hh.frontend.ark.software/api/booking");

			if (!res.ok) {
				throw new Error(`Error ${res.status} ${res.statusText}`);
			}

			data.value = await res.json();
		} catch (e) {
			console.error("Catch error:", e);
			error.value = e;
		} finally {
			loading.value = false;
		}
	};

	return { getData, loading, error, data };
});
