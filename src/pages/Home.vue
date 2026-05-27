<script setup>
import Table from "@/components/Table.vue";
import Section from "@/components/ui/Section.vue";
import ChipSelector from "@/components/ui/ChipSelector.vue";

import { ref, watch, computed } from "vue";

import { useDataStore } from "@/composables/useDataStore";
import { useDate } from "@/composables/useDate";
import { useEventPositioning } from "@/composables/useEventPositioning";

const store = useDataStore();
const { dateFormat, timeToMinutes } = useDate();
const { positionTableEvents } = useEventPositioning();
const selectedDay = ref("");
const zones = ref([
	{ id: 1, label: "1 Этаж", isActive: true },
	{ id: 2, label: "2 Этаж", isActive: false },
	{ id: 3, label: "Банкетный зал", isActive: false },
]);

const chooseDay = (day) => selectedDay.value = day.raw;
const chooseZone = (zone) => zone.isActive = !zone.isActive;
const hasActiveZones = computed(() =>
	zones.value.some(zone => zone.isActive)
);

watch(
	() => store.data?.current_day,
	(day) => {
		if (day) selectedDay.value = day;
	},
	{ immediate: true }
);

const formattedDays = computed(() => {
	return store.data?.available_days.map((dateStr, index) => {
		const dayMonth = dateFormat(dateStr, { day: "numeric", month: "long" }); 

		let label = "";

		if (index === 0) {
			label = "Сегодня";
		} else if (index === 1) {
			label = "Завтра";
		} else {
			label = dateFormat(dateStr, { weekday: "long" }); 
		}

		return {
			id: index, 
			raw: dateStr, 
			dayMonth, 
			label, 
			isActive: selectedDay.value === dateStr,
		};
	});
});

const filteredTables = computed(() => {
	return store.data?.tables
		.filter(table => zones.value.some(zone => zone.isActive && zone.label === table.zone ))
		.map(table => {
			const createEvents = (items, getStart) => {
				return items
					.filter(i => getStart(i).startsWith(selectedDay.value))
					.map(i => ({ ...i, start: getStart(i), end: i.end_time }));
			};

			const events = [
				...createEvents(table.orders, item => item.start_time),
				...createEvents(table.reservations, item => item.seating_time),
			].sort((a, b) => timeToMinutes(a.start) - timeToMinutes(b.start));

			return {
				id: table.id,
				number: table.number,
				zone: table.zone,
				capacity: table.capacity,
				events: positionTableEvents(events),
			};
		})
		.filter(table => table.events.length > 0);
});
</script>

<template>
	<main class="main">
		<div class="container">
			<h1 class="title">Бронирования</h1>

			<Section title="Дата">
				<ChipSelector :items="formattedDays" @select="chooseDay">
					<template #item="{ item }">
						<b class="chip__title">{{ item.dayMonth }}</b>
						<p class="chip__label">{{ item.label }}</p>
					</template>
				</ChipSelector>
			</Section>

			<Section title="Отображаемые зоны">
				<ChipSelector :items="zones" @select="chooseZone" compact />
			</Section>
		</div>

		<Table v-if="hasActiveZones" :tables="filteredTables" :selectedDay="selectedDay" />
	</main>
</template>

<style>
.main {
	padding-top: 32px;
}

.title {
	font-weight: 700;
	font-size: 20px;
	line-height: 28px;
	color: var(--black);
	margin-bottom: 16px;
}
</style>
