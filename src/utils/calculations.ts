function timeToMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

function minutesToHours(minutes: number): number {
  return minutes / 60;
}

export function calculateProduction(
  startTime: string,
  currentTime: string,
  endTime: string,
  currentProduction: number
) {
  const startMinutes = timeToMinutes(startTime);
  const currentMinutes = timeToMinutes(currentTime);
  const endMinutes = timeToMinutes(endTime);

  let elapsedMinutes = currentMinutes - startMinutes;
  if (elapsedMinutes < 0) {
    elapsedMinutes += 24 * 60;
  }

  let remainingMinutes = endMinutes - currentMinutes;
  if (remainingMinutes < 0) {
    remainingMinutes += 24 * 60;
  }

  const elapsedHours = minutesToHours(elapsedMinutes);
  const remainingHours = minutesToHours(remainingMinutes);

  const productionRate = currentProduction / elapsedHours;

  const additionalProduction = productionRate * remainingHours;

  const totalEstimated = currentProduction + additionalProduction;

  return {
    elapsedHours,
    productionRate,
    remainingHours,
    additionalProduction,
    totalEstimated,
  };
}
