const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

/**
 * Format a YYYY-MM-DD string as "Mar 15, 2027" in the local calendar.
 * Date-only strings are not parsed with `new Date(iso)`, which treats them
 * as UTC and can shift the day. Non-date values (for example "Pending")
 * are returned unchanged.
 */
export function formatIsoDate(value) {
  if (!value) return '';
  const match = ISO_DATE.exec(value);
  if (!match) return value;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function todayIsoDate(now = new Date()) {
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

export function formatFileSize(bytes) {
  if (bytes == null || Number.isNaN(Number(bytes))) return '';
  const size = Number(bytes);
  if (size >= 1048576) return `${(size / 1048576).toFixed(1)} MB`;
  if (size >= 1024) return `${Math.round(size / 1024)} KB`;
  return `${size} B`;
}

export function downloadBlob(filename, blob) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.rel = 'noopener';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadClientFile(filename, contents) {
  downloadBlob(filename, new Blob([contents], { type: 'text/plain;charset=utf-8' }));
}
