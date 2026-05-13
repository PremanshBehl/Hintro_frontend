export const formatDuration = (seconds: number): string => {
  if (seconds < 60) return `${seconds} sec`;
  
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  
  const hrStr = hrs > 0 ? `${hrs} hr${hrs > 1 ? 's' : ''}` : '';
  const minStr = mins > 0 ? `${mins} min${mins > 1 ? 's' : ''}` : '';
  const secStr = secs > 0 && hrs === 0 ? `${secs} sec` : ''; // Skip seconds if hrs > 0 for cleaner look as per examples
  
  // Specific instruction: "65 -> 1 min 5 sec", "3871 -> 1 hr 4 mins"
  if (hrs > 0) {
      return `${hrStr} ${minStr}`.trim();
  }
  return `${minStr} ${secStr}`.trim();
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

export const formatTime = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
};
