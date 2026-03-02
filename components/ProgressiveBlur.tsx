"use client";

import React, { useEffect, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";

const ProgressiveBlur = () => {
  const { scrollYProgress } = useScroll();
  const [opacity, setOpacity] = useState(1);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // Start fading out when we reach 95% down the page
    // By 100% (latest = 1), opacity will be 0
    if (latest > 0.95) {
      // Map 0.95 -> 1.0 to opacity 1.0 -> 0.0
      const newOpacity = Math.max(0, 1 - (latest - 0.95) * 20);
      setOpacity(newOpacity);
    } else if (opacity < 1) {
      setOpacity(1);
    }
  });

  return (
    <div
      className="fixed bottom-0 inset-x-0 h-48 pointer-events-none z-50 transition-opacity duration-100"
      style={{ opacity }}
    >
      {/* Base gradient for darkening - adjusted to start transparent and fade in later */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background-dark/30 to-background-dark/95"></div>

      {/* 
        Progressive blur layers. 
        Crucial technique: masks must overlap exactly to smoothly transition the blur intensity. 
        To avoid a hard line at the top, we ensure the very first blur layer starts completely transparent
        and only begins masking in deeper into the container.
      */}
      <div className="absolute inset-0 backdrop-blur-[2px] [mask-image:linear-gradient(to_bottom,transparent_0%,transparent_15%,black_35%,black_100%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,transparent_15%,black_35%,black_100%)]"></div>
      <div className="absolute inset-0 backdrop-blur-[4px] [mask-image:linear-gradient(to_bottom,transparent_35%,black_60%,black_100%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_35%,black_60%,black_100%)]"></div>
      <div className="absolute inset-0 backdrop-blur-[8px] [mask-image:linear-gradient(to_bottom,transparent_60%,black_85%,black_100%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_60%,black_85%,black_100%)]"></div>
      <div className="absolute inset-0 backdrop-blur-[16px] [mask-image:linear-gradient(to_bottom,transparent_85%,black_100%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_85%,black_100%)]"></div>
    </div>
  );
};

export default ProgressiveBlur;
