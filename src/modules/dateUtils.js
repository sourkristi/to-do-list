import { parseISO, isValid, format, startOfToday, isBefore, differenceInCalendarDays, } from 'date-fns';

export const formatDueDate = (dueDate) => { 
    if (!dueDate || typeof dueDate !== 'string') return '';
    const parsedDate = parseISO(dueDate);
    
    const today = startOfToday();

     if (!isValid(parsedDate)) return "";

    return format(parsedDate, 'MMM d, yyyy');
}

const SOON_THRESHOLD_DAYS = 2;

export const getDueStatus = (dueDate) => {
  if (!dueDate || typeof dueDate !== "string") return "none";

  const parsedDate = parseISO(dueDate);

  if (!isValid(parsedDate)) return "none";

  const days = differenceInCalendarDays(parsedDate, new Date());

  if (days < 0) return "overdue";

  if (days <= SOON_THRESHOLD_DAYS) return "soon";

  return "later";
};
    