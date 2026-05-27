<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";

import { useDataStore } from "@/composables/useDataStore.js";
import { useDate } from "@/composables/useDate";

const store = useDataStore();
const { timeToMinutes } = useDate();
const props = defineProps({ timeline: Array });

const SLOT_MINUTES = 30;
const SLOT_HEIGHT = 40;

const PIXELS_PER_MINUTE = SLOT_HEIGHT / SLOT_MINUTES;
const currentTime = ref(new Date());
let timer = null;

const updateCurrentTime = () => currentTime.value = new Date();

onMounted(() => {
	updateCurrentTime();

	const now = new Date();

	const msUntilNextStep = (5 - (now.getMinutes() % 5)) * 60 * 1000 - now.getSeconds() * 1000 - now.getMilliseconds();

	setTimeout(() => {
		updateCurrentTime();

		timer = setInterval(updateCurrentTime, 5 * 60 * 1000);
	}, msUntilNextStep);
});

onUnmounted(() => clearInterval(timer));

const isWithinWorkingHours = computed(() => {
	const currentMinutes = timeToMinutes(formattedCurrentTime.value);
	const openingMinutes = timeToMinutes(store.data?.restaurant.opening_time);
	const closingMinutes = timeToMinutes(store.data?.restaurant.closing_time);

	return currentMinutes >= openingMinutes && currentMinutes <= closingMinutes;
});

const currentTimePosition = computed(() => {
	if (!isWithinWorkingHours.value) return null;

	const currentMinutes = timeToMinutes(formattedCurrentTime.value);
	const openingMinutes = timeToMinutes(store.data?.restaurant.opening_time);

	const diffMinutes = currentMinutes - openingMinutes;

	return diffMinutes * PIXELS_PER_MINUTE;
});

const formattedCurrentTime = computed(() => {
	const tz = store.data?.restaurant.timezone;

	return new Intl.DateTimeFormat("ru-RU", {
		timeZone: tz,
		hour: "2-digit",
		minute: "2-digit",
	}).format(new Date());
});
</script>

<template>
	<div 
		v-if="isWithinWorkingHours && currentTimePosition !== null" 
		class="timeline__current-line" 
		:style="{ top: `${currentTimePosition}px` }"
	></div>

	<div class="timeline__scale">
		<span 
			v-if="isWithinWorkingHours && currentTimePosition !== null" 
			class="timeline__current-time" 
			:style="{ top: `${currentTimePosition}px` }"
		>
			{{ formattedCurrentTime }}
		</span>

		<span class="timeline__scale-item" v-for="(time, index) in timeline" :key="index">
			{{ time }}
		</span>
	</div>

	<div class="timeline__grid">
		<div class="timeline__cell" v-for="(_, index) in timeline" :key="index"></div>
	</div>
</template>

<style>
.timeline__current-line {
	position: absolute;
	left: 32px;
	top: 240px;
	width: calc(100% - 32px);
	height: 1px;
	background: #ff7043;
}

.timeline__scale {
	display: flex;
	flex-flow: column;
	position: sticky;
	left: 0;
	top: 0;
	height: 100%;
	background: var(--white);
	z-index: 199;
	transition: all 0.3s ease;
}

.timeline__current-time {
	position: absolute;
	font-weight: 400;
	font-size: 11px;
	line-height: 14px;
	color: #ffffff;
	display: flex;
	align-items: flex-start;
	justify-content: center;
	width: 32px;
	height: auto;
	left: 0;
	top: 240px;
	transform: translateY(-8px);
	background: #ff7043;
	border-radius: 4px;
	border: 1px solid var(--white);
}

.timeline__scale-item {
	font-weight: 400;
	font-size: 11px;
	line-height: 14px;
	color: var(--color-4);
	display: flex;
	align-items: flex-start;
	justify-content: center;
	width: 32px;
	height: 40px;
}

.timeline__grid {
	position: absolute;
	right: 0;
	top: 0;
	width: calc(100% - 32px);
}

.timeline__cell {
	position: relative;
	height: 40px;
	border-top: 1px solid var(--color-2);
}
</style>
