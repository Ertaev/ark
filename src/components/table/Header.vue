<script setup>
const props = defineProps({ table: Object });
</script>

<template>
	<div class="table__header-row">
		<div class="table__capacity">
			<p>#<b>{{ table.number }}</b> {{ table.capacity }} чел</p>
		</div>

		<div class="table__zone">{{ table.zone }}</div>
	</div>
</template>

<style>
.table__header-row {
	min-width: 80px;
	width: 80px;
	max-width: 80px;
	height: 48px;
	display: flex;
	text-align: center;
	align-items: center;
	flex-direction: column;
	justify-content: center;
	gap: 4px;
	background: var(--white);
	transition: all 0.3s ease;
}

.table__capacity p {
	font-weight: 400;
	font-size: 11px;
	line-height: 14px;
	color: var(--color-3);
}

.table__capacity b {
	font-weight: 600;
	font-size: 13px;
	line-height: 20px;
	color: var(--black);
}

.table__zone {
	font-weight: 400;
	font-size: 11px;
	line-height: 14px;
	color: var(--color-3);
	white-space: nowrap;
	width: 70px;
	overflow: hidden;
}
</style>
