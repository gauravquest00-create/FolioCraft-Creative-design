'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

const DEMO_NOTICE_MESSAGE = 'Demo link — disabled in preview';
const TOAST_DURATION_MS = 2500;

const DemoLinkContext = createContext({
  toastVisible: false,
  toastMessage: DEMO_NOTICE_MESSAGE,
  triggerDemoNotice: () => {},
  handleDemoClick: () => {},
});

export function DemoLinkProvider({ children }) {
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState(DEMO_NOTICE_MESSAGE);
  const timerRef = useRef(null);

  const triggerDemoNotice = useCallback((customMessage) => {
    setToastMessage(customMessage || DEMO_NOTICE_MESSAGE);
    setToastVisible(true);

    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }

    timerRef.current = window.setTimeout(() => {
      setToastVisible(false);
      timerRef.current = null;
    }, TOAST_DURATION_MS);
  }, []);

  const handleDemoClick = useCallback(
    (event) => {
      if (event && typeof event.preventDefault === 'function') {
        event.preventDefault();
      }
      triggerDemoNotice(DEMO_NOTICE_MESSAGE);
    },
    [triggerDemoNotice]
  );

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <DemoLinkContext.Provider
      value={{ toastVisible, toastMessage, triggerDemoNotice, handleDemoClick }}
    >
      {children}
    </DemoLinkContext.Provider>
  );
}

export function useDemoLink() {
  return useContext(DemoLinkContext);
}
