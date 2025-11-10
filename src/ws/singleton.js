let socket = null;
const listeners = new Set();

const defaultUrl = () =>
  (typeof process !== "undefined" &&
    process.env &&
    process.env.REACT_APP_WS_URL) ||
  "ws://localhost:4000/ws";

export function connect(url) {
  const target = url || defaultUrl();
  if (
    socket &&
    (socket.readyState === WebSocket.OPEN ||
      socket.readyState === WebSocket.CONNECTING)
  ) {
    return socket;
  }
  socket = new WebSocket(target);
  socket.onopen = () => {
    // console.log('WS connected');
  };
  socket.onmessage = (evt) => {
    let data = null;
    try {
      data = JSON.parse(evt.data);
    } catch (_e) {
      return;
    }
    listeners.forEach((cb) => {
      try {
        cb(data);
      } catch (_) {}
    });
  };
  socket.onerror = () => {
    // console.warn('WS error');
  };
  socket.onclose = () => {
    // console.log('WS closed');
  };
  return socket;
}

export function subscribe(callback) {
  if (typeof callback !== "function") return () => {};
  listeners.add(callback);
  return () => listeners.delete(callback);
}

export function send(data) {
  if (!socket || socket.readyState !== WebSocket.OPEN) return false;
  try {
    socket.send(typeof data === "string" ? data : JSON.stringify(data));
    return true;
  } catch (_e) {
    return false;
  }
}

export function getSocket() {
  return socket;
}
