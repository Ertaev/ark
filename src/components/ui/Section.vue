<script setup>
defineProps({ title: String });
</script>

<template>
	<div class="section">
		<h2 class="section__title">{{ title }}</h2>

		<slot />
	</div>
</template>

<style>
.section__title {
	font-weight: 400;
	font-size: 11px;
	line-height: 14px;
	color: var(--color-3);
	margin-bottom: 4px;
	position: sticky;
    left: 0;
}

.section {
	overflow: auto;
}

.section::-webkit-scrollbar-thumb {
	background: transparent;
}

.section + .section {
	margin-top: 16px;
}

.section:last-child {
	margin-bottom: 32px;
}
</style>
