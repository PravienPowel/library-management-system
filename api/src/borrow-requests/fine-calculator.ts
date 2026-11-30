// works out the fine for a late return
// no database or Nest in here, so it is easy to test
export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  ratePerDay = 10,
): number {
  const msPerDay = 1000 * 60 * 60 * 24;

  // how many days after the due date was it returned? (never below 0)
  const daysLate = Math.max(
    0,
    Math.ceil((returnDate.getTime() - dueDate.getTime()) / msPerDay),
  );

  return daysLate * ratePerDay;
}