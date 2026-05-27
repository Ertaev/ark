import { ref, watch } from "vue";

const savedTheme = localStorage.getItem("theme");

const isDark = ref(savedTheme ? savedTheme === "dark" : true);

watch(isDark, (value) => {
	const theme = value ? "dark" : "light";
	document.documentElement.setAttribute("data-theme", theme);
	localStorage.setItem("theme", theme);
}, { immediate: true });

export const useTheme = () => {
	const toggleTheme = () => isDark.value = !isDark.value;

	return { toggleTheme };
};
