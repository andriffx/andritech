"use client";

import { MotionGrid, MotionGridCells, type Frames } from "@animate-ui/react/primitives/motion-grid";
import { useShouldReduceMotion } from "@animate-ui/react/utils/motion";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const frames: Frames = [
  [[0, 1], [1, 1], [2, 1]],
  [[1, 1], [2, 1], [3, 1], [2, 0], [2, 2]],
  [[2, 1], [3, 1], [4, 1], [3, 0], [3, 2]],
  [[3, 1], [4, 1]],
  [[4, 1], [0, 1]],
  [[0, 1], [1, 1]],
];

export function StartupSplash({ enabled }: { enabled: boolean }) {
  const [visible, setVisible] = useState(enabled);
  const reduceMotion = useShouldReduceMotion();

  useEffect(() => {
    if (!visible) return;

    const startedAt = performance.now();
    let timer = window.setTimeout(() => setVisible(false), 2200);

    function finish() {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setVisible(false), Math.max(0, 650 - (performance.now() - startedAt)));
    }

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", finish);
    };
  }, [visible]);

  return (
    <AnimatePresence initial={false}>
      {enabled && visible && (
        <motion.div key="startup" className="startup-splash" exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.18, ease: "easeOut" }}>
          <div className="startup-panel" role="status" aria-label={`Loading ${site.name}`}>
            <div className="startup-brand" aria-hidden="true">
              <span className="brand-icon">›_</span>
              <span>{site.name}</span>
            </div>
            <div className="startup-indicator" aria-hidden="true">
              <MotionGrid gridSize={[5, 3]} frames={frames} duration={135} animate={!reduceMotion}>
                <MotionGridCells className="startup-dot" />
              </MotionGrid>
              <span>Loading site</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
