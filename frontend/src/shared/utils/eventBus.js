export function emit(eventName, detail = null) {
  window.dispatchEvent(
    new CustomEvent(eventName, {
      detail,
    }),
  );
}

export function listen(eventName, callback) {
  window.addEventListener(eventName, callback);

  return () => {
    window.removeEventListener(eventName, callback);
  };
}
