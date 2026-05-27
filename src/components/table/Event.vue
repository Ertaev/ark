<script setup>
import { computed } from "vue";

import { useDate } from "@/composables/useDate";

const { dateFormat } = useDate();

const props = defineProps({ event: Object });

const eventClasses = computed(() => ({
	"event--orders": !props.event.seating_time && props.event.status !== "Banquet",
	"event--banquet": !props.event.seating_time && props.event.status === "Banquet",
	"event--queue": props.event.seating_time && props.event.status === "Живая очередь",
	"event--bookings": props.event.seating_time && props.event.status !== "Живая очередь",
}));

const statusClasses = computed(() => ({
	"event__status--precheck": props.event.status === "Bill",
	"event__status--new": props.event.status === "Ожидает подтверждения",
	"event__status--order": props.event.status === "Ожидаем",
	"event__status--hall": props.event.status === "В зале",
}));

const eventStatus = (status) => {
	const statusMap = {
		"New": "Новый",
		"Closed": "Закрытый",
		"Banquet": "Банкет",
		"Bill": "Пречек"
	};

	return statusMap[status] || status;
};

const eventTime = computed(() => {
	const start = props.event.seating_time || props.event.start_time;

	return `${dateFormat(start, { hour: "2-digit", minute: "2-digit" })} - ${dateFormat(props.event.end_time, { hour: "2-digit", minute: "2-digit" })}`;
});
</script>

<template>
	<div 
		:class="['event', eventClasses]" 
		:style="[{ 
			width: `${event.width}px`, 
			height: `${event.height}px`, 
			top: `${event.top}px`, 
			left: `${event.left}px`, 
			zIndex: `${event.zInde}px` 
		}]"
	>
		<div class="event__inner">
			<div v-if="event.seating_time" class="event__id">№{{ event.id }}</div>

			<div class="event__title">
				<template v-if="event.seating_time">
					{{ event.name_for_reservation }}; {{ event.num_people }}<span>чел</span>
				</template>

				<template v-else>
					{{ event.status === "Banquet" ? "Банкет" : "Заказ" }}
				</template>
			</div>

			<div v-if="event.status !== 'Banquet'" :class="['event__status', statusClasses]">
				{{ event.seating_time ? event.status : eventStatus(event.status) }}
			</div>

			<div v-if="event.seating_time" class="event__phone">
				<i class="icon icon-phone"></i>

				<p>{{ event.phone_number }}</p>
			</div>

			<div class="event__time">{{ eventTime }}</div>
		</div>
	</div>
</template>

<style>
.event {
	width: 80px;
	min-height: 10px;
	background: rgba(127, 215, 204, 0.16);
	border-radius: 4px;
	padding: 2px 4px 4px 8px;

	position: absolute;
	overflow: hidden;
	transition: backdrop-filter 0.3s ease;
	cursor: default;
}

.event:hover {
	width: auto !important;
	min-width: 80px;
	backdrop-filter: blur(4px);
	z-index: 100 !important;
	min-height: 80px;
}

.event::before {
	content: "";
	position: absolute;
	left: 0;
	top: 0;
	width: 2px;
	height: 100%;
}

.event--orders::before {
	background: #7fd7cc;
}

.event--banquet {
	background: rgba(179, 72, 247, 0.16);
}

.event--banquet::before {
	background: #7b439e;
}

.event--queue {
	background: rgba(0, 151, 253, 0.16);
}

.event--queue::before {
	background: var(--blue);
}

.event--bookings {
	background: rgba(255, 112, 67, 0.16);
}

.event--bookings::before {
	background: #ff7043;
}

.event__inner {
	position: relative;
	height: 100%;
	overflow: hidden;
	user-select: text;
	-webkit-user-select: text;
	-moz-user-select: text;
}

.event__id {
	font-weight: 400;
	font-size: 8px;
	line-height: 8px;
	color: var(--black);
	text-overflow: ellipsis;
	white-space: nowrap;
	overflow: hidden;
}

.event__title {
	font-weight: 600;
	font-size: 11px;
	line-height: 14px;
	color: var(--black);
	text-overflow: ellipsis;
	white-space: nowrap;
	overflow: hidden;
}

.event__title span {
	font-weight: 400;
	font-size: 8px;
	line-height: 8px;
	color: var(--black);
}

.event__status {
	padding: 2px;
	background: rgba(255, 255, 255, 0.12);
	border-radius: 4px;

	width: fit-content;
	font-weight: 600;
	font-size: 8px;
	line-height: 8px;
	color: var(--black);

	text-overflow: ellipsis;
	white-space: nowrap;
	overflow: hidden;
}

.event__status--precheck {
	background: rgba(74, 201, 155, 0.32);
}

.event__status--new {
	background: var(--blue);
	white-space: nowrap;
}

.event__status--order {
	background: rgba(0, 151, 253, 0.1);
	color: #0097fd;
}

.event__status--hall {
	background: rgba(74, 201, 155, 0.32);
}

.event__phone {
	display: flex;
	align-items: center;
}

.event__phone svg {
	min-width: 12px;
}

.event__phone p {
	font-weight: 400;
	font-size: 11px;
	line-height: 14px;
	color: var(--black);
	text-overflow: ellipsis;
	white-space: nowrap;
	overflow: hidden;
}

.event:hover .event__phone p {
	text-overflow: clip;
	overflow: inherit;
}

.event__time {
	font-weight: 400;
	font-size: 11px;
	line-height: 14px;
	color: var(--black);
}
</style>
