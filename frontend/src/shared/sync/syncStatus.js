const listeners = new Set();
let status = {
  online: typeof navigator === "undefined" ? true : navigator.onLine,
  active: false,
  error: null,
  lastSyncedAt: null,
};

function emit() {
  listeners.forEach((listener) => listener(status));
}

export function setSyncStatus(patch) {
  status = {
    ...status,
    ...patch,
  };
  emit();
}

export function subscribeSyncStatus(listener) {
  listeners.add(listener);
  listener(status);

  return () => listeners.delete(listener);
}

if (typeof window !== "undefined") {
  window.addEventListener("online", () => {
    setSyncStatus({ online: true, error: null });
  });

  window.addEventListener("offline", () => {
    setSyncStatus({ online: false });
  });
}
