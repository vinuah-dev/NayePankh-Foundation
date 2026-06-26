// An event is "ended" if an admin ended it, or its date has passed (day after).
export const isEventEnded = (event) => {
  if (!event) return false;
  if (event.status === "ended") return true;
  if (!event.date) return false;
  const d = new Date(event.date);
  if (isNaN(d)) return false;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const ev = new Date(d); ev.setHours(0, 0, 0, 0);
  return ev < today; // visible on the event day, moves to history the next day
};

export const isEventActive = (event) => !isEventEnded(event);
