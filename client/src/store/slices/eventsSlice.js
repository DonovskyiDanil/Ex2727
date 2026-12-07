import { createSlice } from '@reduxjs/toolkit';

const EVENTS_SLICE_NAME = 'events';
const LEGACY_STORAGE_KEY = 'events-data';
const storageKeyForUser = (userId) => `${LEGACY_STORAGE_KEY}:${userId}`;

const normalizeEvents = (events) =>
  Array.isArray(events)
    ? events.flatMap((event, index) => {
        if (!event || typeof event !== 'object') return [];
        const title = event.title ?? event.name;
        const targetDate = event.targetDate ?? event.dateTime;
        const notifyBefore = Number(event.notifyBefore ?? event.reminderMinutes ?? 15);
        if (
          typeof title !== 'string' ||
          !title.trim() ||
          !Number.isFinite(new Date(targetDate).getTime())
        ) {
          return [];
        }
        return [{
          ...event,
          id: event.id ?? `legacy-${index}-${new Date(targetDate).getTime()}`,
          title: title.trim(),
          targetDate,
          notifyBefore: Number.isFinite(notifyBefore) && notifyBefore >= 0
            ? notifyBefore
            : 15,
        }];
      })
    : [];

const parseStoredEvents = (value) => {
  try {
    return normalizeEvents(JSON.parse(value));
  } catch (error) {
    console.error('Unable to parse saved event reminders:', error);
    return [];
  }
};

const readFromStorage = (userId) => {
  try {
    const key = storageKeyForUser(userId);
    const saved = localStorage.getItem(key);
    if (saved !== null) return parseStoredEvents(saved);

    const legacyEvents = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacyEvents) {
      const events = parseStoredEvents(legacyEvents);
      localStorage.setItem(key, JSON.stringify(events));
      localStorage.removeItem(LEGACY_STORAGE_KEY);
      return events;
    }
    return [];
  } catch (error) {
    console.error('Unable to load saved event reminders:', error);
    return [];
  }
};

const writeToStorage = (userId, events) => {
  if (!userId) return;
  try {
    localStorage.setItem(storageKeyForUser(userId), JSON.stringify(events));
  } catch (error) {
    console.error('Unable to save event reminders:', error);
  }
};

const initialState = {
  userId: null,
  events: [],
};

const eventsSlice = createSlice({
  name: EVENTS_SLICE_NAME,
  initialState,
  reducers: {
    setEventsUser: (state, { payload: userId }) => {
      if (state.userId === userId) return;
      state.userId = userId || null;
      state.events = userId ? readFromStorage(userId) : [];
    },
    addEvent: (state, { payload }) => {
      if (!state.userId) return;
      state.events.push({
        id:
          typeof crypto !== 'undefined' && crypto.randomUUID
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random()}`,
        ...payload,
      });
      writeToStorage(state.userId, state.events);
    },
    deleteEvent: (state, { payload }) => {
      state.events = state.events.filter((event) => event.id !== payload);
      writeToStorage(state.userId, state.events);
    },
    clearEvents: (state) => {
      state.events = [];
      writeToStorage(state.userId, state.events);
    },
  },
});

const { actions, reducer } = eventsSlice;

export const { addEvent, deleteEvent, clearEvents, setEventsUser } = actions;


export const countEventsNeedingReminder = (events, now = Date.now()) =>
  (Array.isArray(events) ? events : []).filter((event) => {
    if (!event || typeof event !== 'object') return false;
    const reminderAt =
      new Date(event.targetDate).getTime() - Number(event.notifyBefore) * 60_000;
    return Number.isFinite(reminderAt) && reminderAt <= now;
  }).length;

export default reducer;
