"use client";

import { useRef, useState, type ReactNode } from "react";

interface WidgetHostProps {
  mount: (container: HTMLDivElement) => void;
  readySelector: string;
  children: ReactNode;
}

// The imperative widgets create separate roots. Keep the preview until the
// live controls exist, even when a widget renders into its own shadow tree.
export default function WidgetHost({ mount, readySelector, children }: WidgetHostProps) {
  const mounted = useRef<HTMLDivElement | null>(null);
  const [ready, setReady] = useState(false);

  function attach(container: HTMLDivElement | null) {
    if (!container || ready || new URLSearchParams(location.search).get("reactedge_mount") === "0") return;
    if (mounted.current !== container) {
      mounted.current = container;
      try {
        mount(container);
      } catch (error) {
        console.error("Failed to mount ReactEdge widget", error);
        return;
      }
    }

    const root = container.shadowRoot ?? container;
    const observer = new MutationObserver(checkReady);
    function checkReady() {
      if (root.querySelector(readySelector)) {
        observer.disconnect();
        setReady(true);
      }
    }

    observer.observe(root, { childList: true, subtree: true });
    checkReady();
    return () => observer.disconnect();
  }

  return (
    <>
      {!ready && children}
      <div hidden={!ready} ref={attach} />
    </>
  );
}
