import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './EventsPage.module.sass';
import { format, formatDistanceToNowStrict, isPast, isValid } from 'date-fns';
import { enUS } from 'date-fns/locale';
import {
  addEvent,
  deleteEvent,
  setEventsUser,
} from '../../store/slices/eventsSlice';
import { useExpiredEventsCount } from '../../hooks/useExpiredEventsCount';

const getEventDateValue = (event) => event?.targetDate ?? event?.dateTime ?? '';

const safeParseDate = (dateValue) => {
  if (!dateValue) return null;
  const parsed = new Date(dateValue);
  return isValid(parsed) ? parsed : null;
};

const TimerItem = ({ event, onDelete }) => {
  const rawDate = getEventDateValue(event);
  const targetDate = safeParseDate(rawDate);
  const [timeLeft, setTimeLeft] = useState('');
  const [passed, setPassed] = useState(() => (targetDate ? isPast(targetDate) : false));
  const intervalRef = useRef(null);

  const calculateTimeLeft = useCallback(() => {
    const currentTarget = safeParseDate(getEventDateValue(event));
    if (!currentTarget) {
      setTimeLeft('Invalid date');
      return;
    }

    if (isPast(currentTarget)) {
      setPassed(true);
      setTimeLeft('Event passed');
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    setPassed(false);
    setTimeLeft(formatDistanceToNowStrict(currentTarget, { addSuffix: true, locale: enUS }));
  }, [event]);

  useEffect(() => {
    calculateTimeLeft();
    intervalRef.current = setInterval(calculateTimeLeft, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [calculateTimeLeft]);

  const formattedDate = targetDate
    ? format(targetDate, 'MMM dd, yyyy, hh:mm a', { locale: enUS })
    : rawDate;

  return (
    <li className={`${styles.timerItem} ${passed ? styles.passed : ''}`}>
      <div className={styles.timerInfo}>
        <h3 className={styles.eventName}>{event.title}</h3>
        <p className={styles.eventDate}>Date: {formattedDate}</p>
        <p className={styles.timeLeft}>{timeLeft}</p>
        <p className={styles.timeLeft}>
          Reminder: {event.notifyBefore === 0 ? 'at event time' : `${event.notifyBefore} minutes before`}
        </p>
      </div>
      <button
        type="button"
        onClick={() => onDelete(event.id)}
        className={styles.deleteButton}
        aria-label={`Delete ${event.title}`}
      >
        &times;
      </button>
    </li>
  );
};

const EventsPage = () => {
  const dispatch = useDispatch();
  const { data: user } = useSelector((state) => state.userStore);
  const { events: storedEvents, userId } = useSelector((state) => state.eventsStore);
  const rawCustomerId = user?.id ?? user?._id;
  const customerId =
    user?.role === 'customer' && rawCustomerId != null
      ? String(rawCustomerId)
      : null;
  const [eventName, setEventName] = useState('');
  const [eventDateTime, setEventDateTime] = useState('');
  const [notifyBefore, setNotifyBefore] = useState('15');
  const [errorMessage, setErrorMessage] = useState('');
  const events = customerId === userId ? storedEvents : [];
  const sortedEvents = [...events].sort((a, b) => {
    const timeA = safeParseDate(getEventDateValue(a))?.getTime() ?? Number.MAX_SAFE_INTEGER;
    const timeB = safeParseDate(getEventDateValue(b))?.getTime() ?? Number.MAX_SAFE_INTEGER;
    return timeA - timeB;
  });
  const remindersDue = useExpiredEventsCount();

  useEffect(() => {
    if (customerId !== userId) {
      dispatch(setEventsUser(customerId));
    }
  }, [customerId, userId, dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = eventName.trim();
    const parsedDate = safeParseDate(eventDateTime);

    if (!trimmedName || !parsedDate) {
      setErrorMessage('Please enter an event name and a valid date and time.');
      return;
    }

    if (isPast(parsedDate)) {
      setErrorMessage('Please choose a date and time in the future.');
      return;
    }

    setErrorMessage('');

    dispatch(addEvent({
      title: trimmedName,
      targetDate: eventDateTime,
      notifyBefore: Number(notifyBefore),
      createdAt: new Date().toISOString(),
    }));
    setEventName('');
    setEventDateTime('');
  };

  const handleDelete = (id) => {
    dispatch(deleteEvent(id));
  };

  return (
    <div className={styles.eventsPage}>
      <h1 className={styles.pageTitle}>Contest Reminders</h1>
      {remindersDue > 0 && (
        <p className={styles.errorText} role="status">
          {remindersDue} {remindersDue === 1 ? 'reminder is' : 'reminders are'} due.
        </p>
      )}

      <form onSubmit={handleSubmit} className={styles.eventForm} noValidate>
        <div className={styles.formGroup}>
          <label htmlFor="eventName">Reminder Name:</label>
          <input
            type="text"
            id="eventName"
            value={eventName}
            onChange={(e) => setEventName(e.target.value)}
            placeholder="e.g., New Year Contest"
            required
          />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="eventDateTime">Contest Date and Time:</label>
          <input
            type="datetime-local"
            id="eventDateTime"
            value={eventDateTime}
            onChange={(e) => setEventDateTime(e.target.value)}
            required
          />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="notifyBefore">Remind me:</label>
          <select
            id="notifyBefore"
            value={notifyBefore}
            onChange={(e) => setNotifyBefore(e.target.value)}
          >
            <option value="0">At event time</option>
            <option value="5">5 minutes before</option>
            <option value="15">15 minutes before</option>
            <option value="30">30 minutes before</option>
            <option value="60">1 hour before</option>
            <option value="1440">1 day before</option>
          </select>
        </div>
        {errorMessage && <p className={styles.errorText}>{errorMessage}</p>}
        <button type="submit" className={styles.submitButton}>
          Add Reminder
        </button>
      </form>

      <div className={styles.timersListContainer}>
        {sortedEvents.length === 0 ? (
          <p className={styles.noTimers}>No reminders set yet. Add one above.</p>
        ) : (
          <ul className={styles.timersList}>
            {sortedEvents.map((event) => (
              <TimerItem key={event.id} event={event} onDelete={handleDelete} />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default EventsPage;