export function convertToMinutes(timeStr, period) {
  if (!timeStr) return 0;
  // SPLIT time INTO hours, minutes
  let [hours, minutes] = timeStr.split(':').map(Number);

  // IF period == "PM" AND hours != 12 THEN
  if (period === 'PM' && hours !== 12) {
    // hours ← hours + 12
    hours = hours + 12;
  }

  // IF period == "AM" AND hours == 12 THEN
  if (period === 'AM' && hours === 12) {
    // hours ← 0
    hours = 0;
  }

  // RETURN (hours * 60 + minutes)
  return (hours * 60 + (minutes || 0));
}

export function formatTime(minutes) {
  const roundedMins = Math.round(minutes);
  const h = Math.floor(roundedMins / 60);
  const m = roundedMins % 60;
  const period = h >= 12 && h < 24 ? 'PM' : 'AM';
  const displayH = h % 12 === 0 ? 12 : h % 12;
  return `${displayH.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')} ${period}`;
}

export function calculateMinPlatforms(trains) {
  if (!trains || trains.length === 0) return 0;

  const arrivals = trains.map(t => t.arrival_minutes).sort((a, b) => a - b);
  const departures = trains.map(t => t.departure_minutes).sort((a, b) => a - b);

  let platforms_needed = 0;
  let max_platforms = 0;
  let i = 0, j = 0;
  const n = trains.length;

  while (i < n && j < n) {
    if (arrivals[i] <= departures[j]) {
      platforms_needed++;
      i++;
      if (platforms_needed > max_platforms) {
        max_platforms = platforms_needed;
      }
    } else {
      platforms_needed--;
      j++;
    }
  }

  return max_platforms;
}

export function calculateOptimalIdleTime(trains) {
  if (!trains || trains.length < 2) return 0;

  const processedTrains = trains.map(t => ({
    ...t,
    arr: t.arrival_minutes,
    dep: t.departure_minutes
  }));

  processedTrains.sort((a, b) => a.dep - b.dep);
  
  const n = processedTrains.length;
  const large_value = Infinity;
  const dp = new Array(n);
  
  // FOR i FROM 0 TO n-1
  //     DP[i] ← large_value
  // END FOR
  for (let i = 0; i < n; i++) {
    dp[i] = large_value;
  }

  // DP[0] ← 0
  dp[0] = 0;

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (processedTrains[j].dep <= processedTrains[i].arr) {
        let gap = processedTrains[i].arr - processedTrains[j].dep;
        if (dp[j] !== large_value) {
            dp[i] = Math.min(dp[i], dp[j] + gap);
        } else if (dp[i] === large_value) {
            // Allows the algorithm to still function reasonably for disconnected components
            dp[i] = gap;
        }
      }
    }
  }

  let min_idle_time = large_value;
  for (let i = 0; i < n; i++) {
    if (dp[i] !== large_value) {
      min_idle_time = Math.min(min_idle_time, dp[i]);
    }
  }

  return min_idle_time === large_value ? 0 : min_idle_time;
}
