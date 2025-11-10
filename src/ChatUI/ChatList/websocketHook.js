import { useEffect, useRef } from "react";
import {
  connect as connectWs,
  subscribe as subscribeWs,
  getSocket,
} from "../../ws/singleton";

const MESSASGE_TYPES = {
  SYNC_LATEST: "sync_latest",
};
// Hook wrapper that delegates to the singleton WebSocket
export const useWebSocket = (url, onMessage) => {
  const unsubscribeRef = useRef(null);

  useEffect(() => {
    // Connect (no-op if already connected)
    connectWs(url);

    // Subscribe to messages
    unsubscribeRef.current = subscribeWs((data) => {
      if (data?.type === MESSASGE_TYPES.SYNC_LATEST) {
        
      }
      if (onMessage) onMessage(data);
    });

    return () => {
      if (unsubscribeRef.current) unsubscribeRef.current();
    };
  }, [url, onMessage]);

  return { socket: getSocket() };
};

export default useWebSocket;
