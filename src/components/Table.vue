<script setup>
import Header from "./table/Header.vue";
import Overlay from "./table/Overlay.vue";
import Timeline from "./table/Timeline.vue";
import Event from "./table/Event.vue";

import { ref, computed, toRef } from "vue";

import { useDate } from "@/composables/useDate";
import { useTimeSelection } from "@/composables/useTimeSelection";

const props = defineProps({ 
	tables: Array, 
	selectedDay: String,
});

const tableContent = ref(null);
const { generateTimeline } = useDate();
const { 
	isSelecting, 
	isPending, 
	newtables, 
	newstartTime, 
	newendTime, 
	selectionStyle, 
	handleMouseDown, 
	handleMouseMove 
} = useTimeSelection(tableContent, toRef(props, "tables"), toRef(props, "selectedDay"));

const timeline = computed(() => generateTimeline());
</script>

<template>
	<div class="table-wrapper">
		<div class="table">

			<div class="table__header">
				<Header v-for="table in tables" :table="table" :key="table.id" />
			</div>

			<div 
				ref="tableContent" 
				class="table__inner" 
				:style="{ height: `${40 * timeline.length}px` }" 
				@mousedown="handleMouseDown" 
				@mousemove="handleMouseMove"
			>
				<Overlay 
					:isSelecting="isSelecting"
					:isPending="isPending"
					:newtables="newtables"
					:newstartTime="newstartTime"
					:newendTime="newendTime"
					:selectionStyle="selectionStyle"
				/>

				<Timeline :timeline="timeline" />

				<div class="column-events" v-for="table in tables" :key="table.id">
					<Event v-for="event in table.events" :event="event" :key="event.id" />
				</div>
			</div>

		</div>
	</div>
</template>

<style>
.table-wrapper {
	position: relative;
	max-width: 1240px;
	padding: 0 20px;
	margin: 0 auto;
}

.table-wrapper::before {
	content: "";
	position: absolute;
	top: 0;
	left: 20px;
	background: var(--white);
	transition: all 0.3s ease;
	width: 32px;
	height: 48px;
	z-index: 201;
}

@media screen and (max-width: 480px) {
	.table-wrapper {
		padding: 0 10px;
	}

	.table-wrapper::before {
		left: 10px;
	}
}

.table {
	position: relative;
	width: calc(100vw - ((100vw - 1160px) / 2));
	height: 400px;
	overflow-y: auto;
	overscroll-behavior: contain;
}

@media screen and (max-width: 1240px) {
	.table {
		width: 100%;
	}
}

.table__header {
	padding-left: 32px;
	display: flex;
	position: sticky;
	top: 0;
	z-index: 200;
	background: var(--white);
	transition: all 0.3s ease;
}

.table__inner {
	position: relative;
	display: flex;
	min-width: max-content;
	user-select: none;
	-webkit-user-select: none;
	-moz-user-select: none;
}

.column-events {
	position: relative;
	width: 100%;
	height: 100%;
	border-right: 1px solid var(--color-2);
	min-width: 80px;
	width: 80px;
	max-width: 80px;
}
</style>
