import { useDataStore } from "@/composables/useDataStore";
import { useDate } from "@/composables/useDate";

export const useEventPositioning = () => {
	const store = useDataStore();
	const { timeToMinutes } = useDate();

	const SLOT_HEIGHT = 40;
	const SLOT_MINUTES = 30;
	const PIXELS_PER_MINUTE = SLOT_HEIGHT / SLOT_MINUTES;

	const OVERLAP_OFFSET = 4;
	const START_CLUSTER_MINUTES = 30;
	const BASE_WIDTH = 80;

	const getTop = (dateStr) => {
		const eventMinutes = timeToMinutes(dateStr);
		const openingTotalMinutes = timeToMinutes(store.data.restaurant.opening_time);

		return (eventMinutes - openingTotalMinutes) * PIXELS_PER_MINUTE;
	};

	const getHeight = (start, end) => {
		const startMinutes = timeToMinutes(start);
		const endMinutes = timeToMinutes(end);

		return (endMinutes - startMinutes) * PIXELS_PER_MINUTE;
	};

	const positionEvent = (event, positioned) => {
		const start = event.start;
		const end = event.end;
		const startMin = timeToMinutes(start);
		const endMin = timeToMinutes(end);
		const top = getTop(start);
		const height = getHeight(start, end);

		const overlappingEvents = positioned.filter(prev => {
			const prevStartMin = timeToMinutes(prev.start);
			const prevEndMin = timeToMinutes(prev.end);

			return startMin < prevEndMin && endMin > prevStartMin;
		});

		if (overlappingEvents.length === 0) {
			positioned.push({ ...event, top, height, left: 0, width: BASE_WIDTH });
		} else {
			const earliestOverlapping = overlappingEvents.reduce((earliest, current) => {
				return timeToMinutes(current.start) < timeToMinutes(earliest.start) ? current : earliest;
			});

			const earliestStartMin = timeToMinutes(earliestOverlapping.start);
			const isCloseStart = Math.abs(startMin - earliestStartMin) <= START_CLUSTER_MINUTES;

			if (isCloseStart) {
				const clusterEvents = positioned.filter(prev => {
					const prevStartMin = timeToMinutes(prev.start);
					const prevEndMin = timeToMinutes(prev.end);

					const isInCluster = Math.abs(prevStartMin - earliestStartMin) <= START_CLUSTER_MINUTES;
					const overlaps = startMin < prevEndMin && endMin > prevStartMin;

					return isInCluster && overlaps;
				});

				clusterEvents.push({ ...event, top, height });
				const widthPerItem = BASE_WIDTH / clusterEvents.length;

				clusterEvents.forEach((item, index) => {
					const existingIndex = positioned.findIndex(p =>  p.id === item.id);

					if (existingIndex !== -1) {
						positioned[existingIndex].left = index * widthPerItem;
						positioned[existingIndex].width = widthPerItem;
					} else {
						positioned.push({ ...item, left: index * widthPerItem, width: widthPerItem });
					}
				});
			} else {
				const closePeers = overlappingEvents.filter(prev => {
					const prevStartMin = timeToMinutes(prev.start);
					return Math.abs(prevStartMin - startMin) <= START_CLUSTER_MINUTES;
				});

				if (closePeers.length > 0) {
					const baseLeft = earliestOverlapping.left + OVERLAP_OFFSET;
					const availableWidth = BASE_WIDTH - baseLeft;
					
					closePeers.push({ ...event, top, height });

					const widthPerPeer = availableWidth / closePeers.length;

					closePeers.forEach((item, index) => {
						const existingIndex = positioned.findIndex(p => p.id === item.id);
						
						if (existingIndex !== -1) {
							positioned[existingIndex].left = baseLeft + (index * widthPerPeer);
							positioned[existingIndex].width = widthPerPeer;
						} else {
							positioned.push({
								...item,
								left: baseLeft + (index * widthPerPeer),
								width: widthPerPeer,
							});
						}
					});
				} else {
					const maxLeft = Math.max(...overlappingEvents.map(e => e.left || 0));
					const left = maxLeft + OVERLAP_OFFSET;
					const width = BASE_WIDTH - left;

					positioned.push({ ...event, top, height, left, width });
				}
			}
		}
	};

	const positionTableEvents = (events) => {
		const positioned = [];
		events.forEach((event) => positionEvent(event, positioned));

		return positioned;
	};

	return { positionTableEvents };
}
