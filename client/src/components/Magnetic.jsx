import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Magnetic({ children, range = 80, speed = 0.35 }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const rect = el.getBoundingClientRect();
      const x = clientX - (rect.left + rect.width / 2);
      const y = clientY - (rect.top + rect.height / 2);

      // Check distance from center
      const distance = Math.sqrt(x * x + y * y);

      if (distance < range) {
        // Move towards cursor
        gsap.to(el, {
          x: x * 0.45,
          y: y * 0.45,
          duration: speed,
          ease: "power2.out",
        });
      } else {
        // Return to original position
        gsap.to(el, {
          x: 0,
          y: 0,
          duration: 0.6,
          ease: "elastic.out(1, 0.3)",
        });
      }
    };

    const handleMouseLeave = () => {
      // Release elastic bounce
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: "elastic.out(1, 0.3)",
      });
    };

    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      if (el) {
        el.removeEventListener("mousemove", handleMouseMove);
        el.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, [range, speed]);

  return (
    <div ref={containerRef} className="inline-block">
      {children}
    </div>
  );
}
