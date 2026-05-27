import { computed, ref, onMounted, onUnmounted } from "vue";

import { useDate } from "@/composables/useDate";
import { useDataStore } from "@/composables/useDataStore";

export const useTimeSelection = (gridContainer, tables, selectedDay) => {
	const store = useDataStore();
	const { dateFormat } = useDate();

	const isSelecting = ref(false);
	const isPending = ref(false);
	const selectionStart = ref(null);
	const selectionCurrent = ref(null);
	const selectionData = ref({
		startTableIndex: null,
		endTableIndex: null,
		startY: null,
		endY: null
	});

	const SLOT_HEIGHT = 20;

	const selectionStyle = computed(() => {
		if (!isSelecting.value && selectionData.value.startTableIndex === null) return { display: "none" };

		const data = isSelecting.value ? {
			startTableIndex: selectionStart.value?.tableIndex,
			endTableIndex: selectionCurrent.value?.tableIndex,
			startY: selectionStart.value?.y,
			endY: selectionCurrent.value?.y
		} : selectionData.value;

		if (data.startTableIndex === null || data.endTableIndex === null) return { display: "none" };

		const minTableIndex = Math.min(data.startTableIndex, data.endTableIndex);
		const maxTableIndex = Math.max(data.startTableIndex, data.endTableIndex);
		const minY = Math.min(data.startY, data.endY);
		const maxY = Math.max(data.startY, data.endY);

		const roundedMinY = Math.floor(minY / SLOT_HEIGHT) * SLOT_HEIGHT;
		const roundedMaxY = Math.ceil(maxY / SLOT_HEIGHT) * SLOT_HEIGHT;

		const left = 32 + (minTableIndex * 80);
		const width = (maxTableIndex - minTableIndex + 1) * 80;
		const top = roundedMinY;
		const height = roundedMaxY - roundedMinY;

		return {
			left: `${left}px`,
			width: `${width}px`,
			top: `${top}px`,
			height: `${height}px`,
			display: "block"
		};
	});

	const getMousePosition = (event) => {
		const rect = gridContainer.value.getBoundingClientRect();
		const scrollTop = gridContainer.value.scrollTop;
		const scrollLeft = gridContainer.value.scrollLeft;

		return {
			x: event.clientX - rect.left + scrollLeft,
			y: event.clientY - rect.top + scrollTop,
		};
	};

	const handleMouseDown = (event) => {
		if (event.target.closest(".event") || event.target.closest(".overlay--pending")) return;

		const { x, y } = getMousePosition(event);

		const tableIndex = Math.floor((x - 32) / 80);

		if ( tableIndex < 0 || tableIndex >= tables.value.length ) return;

		isSelecting.value = true;

		selectionStart.value = { tableIndex, x, y };
		selectionCurrent.value = { tableIndex, x, y };
	};

	const newtables = ref(null);
	const newstartDate = ref(null);
	const newstartTime = ref(null);
	const newendTime = ref(null);

	const handleMouseMove = (event) => {
		if (!isSelecting.value) return;
		if (!event.target.closest(".column-events")) return;

		const { x, y } = getMousePosition(event);

		const tableIndex = Math.floor((x - 32) / 80);

		selectionCurrent.value = { tableIndex, x, y };

		updateSelectionData();
	};

	const handleMouseUp = () => {
		if (!isSelecting.value) return;

		isSelecting.value = false;
		isPending.value = true;
	};

	const updateSelectionData = () => {
		if (!selectionStart.value || !selectionCurrent.value) return;

		const minTableIndex = Math.min(
			selectionStart.value.tableIndex,
			selectionCurrent.value.tableIndex
		);

		const maxTableIndex = Math.max(
			selectionStart.value.tableIndex,
			selectionCurrent.value.tableIndex
		);

		const minY = Math.min(
			selectionStart.value.y,
			selectionCurrent.value.y
		);

		const maxY = Math.max(
			selectionStart.value.y,
			selectionCurrent.value.y
		);

		const roundedMinY = Math.floor(minY / SLOT_HEIGHT) * SLOT_HEIGHT;
		const roundedMaxY = Math.ceil(maxY / SLOT_HEIGHT) * SLOT_HEIGHT;

		selectionData.value = {
			startTableIndex: minTableIndex,
			endTableIndex: maxTableIndex,
			startY: roundedMinY,
			endY: roundedMaxY
		};

		const [openHour, openMinute] = store.data.restaurant.opening_time.split(":").map(Number);

		const startMinutes = (roundedMinY / SLOT_HEIGHT) * 15;
		const endMinutes = (roundedMaxY / SLOT_HEIGHT) * 15;
		const startHour = openHour + Math.floor(startMinutes / 60);
		const startMin = openMinute + (startMinutes % 60);
		const endHour = openHour + Math.floor(endMinutes / 60);
		const endMin = openMinute + (endMinutes % 60);

		newtables.value = tables.value.slice( minTableIndex, maxTableIndex + 1 );

		newstartDate.value = `${dateFormat(selectedDay.value, { day: "numeric", month: "long" })}`;
		newstartTime.value = `${String(startHour).padStart(2, "0")}:${String(startMin).padStart(2, "0")}`;
		newendTime.value = `${String(endHour).padStart(2, "0")}:${String(endMin).padStart(2, "0")}`;
	};

	const handleClickOutside = (event) => {
		if (!event.target.closest(".table__inner") && !isSelecting.value) {
			selectionData.value = {
				startTableIndex: null,
				endTableIndex: null,
				startY: null,
				endY: null
			};
		}
	};

	onMounted(() => {
		document.addEventListener("mouseup", handleMouseUp);
		document.addEventListener("click", handleClickOutside);
	});

	onUnmounted(() => {
		document.removeEventListener("mouseup", handleMouseUp);
		document.removeEventListener("click", handleClickOutside);
	});

	return { isSelecting, isPending, newtables, newstartTime, newendTime, selectionStyle, handleMouseDown, handleMouseMove };
};
