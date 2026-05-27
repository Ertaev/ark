<script setup>
const props = defineProps({
	items: Array,
	compact: Boolean,
});

const emit = defineEmits(["select"]);
</script>

<template>
	<div class="chips">
		<div
			v-for="item in items"
			:class="['chip', { 'chip--active': item.isActive, 'chip--compact': compact }]"
			@click="$emit('select', item)"
			:key="item.id"
		>
			<slot name="item" :item="item">
				<p class="chip__label">{{ item.label }}</p>
			</slot>
		</div>
	</div>
</template>

<style>
.chips {
	display: flex;
	align-items: center;
	gap: 8px;
}

.chip {
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: flex-start;
	padding: 4px 8px;
	background: var(--color-5);
	border-radius: 8px;
	cursor: pointer;
}

.chip--compact {
	padding: 4px 6px;
	border-radius: 4px;
}

.chip__title {
	font-weight: 600;
	font-size: 11px;
	line-height: 14px;
	color: var(--black);
}

.chip__label {
	font-weight: 400;
	font-size: 11px;
	line-height: 14px;
	color: var(--black);
	white-space: nowrap;
}

.chip--active {
	background: var(--blue);
	cursor: default;
}

.chip--active .chip__title,
.chip--active .chip__label {
	color: #ffffff;
}
</style>
