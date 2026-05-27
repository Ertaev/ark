<script setup>
const props = defineProps({
	error: String,
});
</script>

<template>
	<div class="error">
		<div class="container">
			<h1 class="title">Ошибка</h1>

			<p>{{ error }}</p>
		</div>
	</div>
</template>

<style>
.error{
	padding-top: 32px;
}
</style>