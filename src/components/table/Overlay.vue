<script setup>
const props = defineProps({
	isSelecting: Boolean,
	isPending: Boolean,
	newtables: Array,
	newstartTime: String,
	newendTime: String,
	selectionStyle: Object,
});

const createEvent = () => {
	console.log({
		"ID выбранных столов": props.newtables?.map(t => `#${t.number}`).join(" + "),
		"Время начала": props.newstartTime,
		"Время окончания": props.newendTime
	});
};
</script>

<template>
	<div 
		:class="['overlay', { 'overlay--active': isSelecting, 'overlay--pending': isPending }]" 
		:style="selectionStyle"
	>
		<div class="overlay__inner">
			<p>Новое бронирование:</p>
			<p>Столы: {{ newtables?.map(t => `#${t.number}`).join(" + ") }}</p>
			<p>{{ newstartTime }} - {{ newendTime }}</p>
			<p>На {{ newtables?.reduce((sum, t) => sum + t.capacity, 0) }} чел</p>

			<div class="overlay__buttons">
				<button class="overlay__button overlay__button--create" @click="createEvent">Создать</button>
			</div>
		</div>
	</div>
</template>

<style>
.overlay {
	position: absolute;
	background: rgba(0, 122, 255, 0.2);
	border: 2px solid var(--blue);
	border-radius: 4px;
	z-index: 1;
	overflow: hidden;
}

.overlay.overlay.overlay--active {
	pointer-events: none;
}

.overlay.overlay--active,
.overlay:hover {
	overflow: visible;
}

.overlay__inner {
	display: flex;
	flex-direction: column;
	gap: 4px;
	padding: 6px;
	height: 100%;
}

.overlay.overlay--active .overlay__inner,
.overlay:hover .overlay__inner {
	position: absolute;
	left: 0;
	top: 0;
	background: rgba(117, 117, 117, 0.7);
	width: 100%;
	height: fit-content;
}

.overlay p {
	font-weight: 600;
	font-size: 12px;
	line-height: 100%;
	color: var(--black);
}

.overlay__buttons {
	display: flex;
	flex-direction: column;
	gap: 4px;
}

.overlay__button {
	width: 100%;
	height: 24px;
    border-radius: 4px;
}

.overlay__button--create {
	background: var(--blue);
}
</style>
