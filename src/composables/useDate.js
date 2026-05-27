import { useDataStore } from "@/composables/useDataStore";

export const useDate = () => {
	const store = useDataStore();

	const dateFormat = (dateValue, options = {}) => {
		const date = new Date(dateValue);

		const formattedDate = new Intl.DateTimeFormat("ru-RU", {
			...options,
			timeZone: store.data?.restaurant.timezone,
		}).format(date);

		return formattedDate;
	};

	const generateTimeline = () => {
		const timeline = [];

		let openingMinutes = timeToMinutes(store.data?.restaurant.opening_time);
		let closingMinutes = timeToMinutes(store.data?.restaurant.closing_time);

		if (closingMinutes < openingMinutes) closingMinutes += 24 * 60;

		for (let current = openingMinutes; current <= closingMinutes; current += 30) {
			timeline.push(minutesToTime(current));
		}

		return timeline;
	};

	const timeToMinutes = (time) => {
		if (!time) return;
		if (time && time.includes("T")) time = time.split("T")[1].slice(0, 5);

		const [h, m] = time.split(":").map(Number);

		return h * 60 + m;
	};

	const minutesToTime = (minutes) => {
		minutes = minutes % (24 * 60);

		const h = String(Math.floor(minutes / 60)).padStart(2, "0");
		const m = String(minutes % 60).padStart(2, "0");

		return `${h}:${m}`;
	};

	return { dateFormat, timeToMinutes, minutesToTime, generateTimeline };
};
