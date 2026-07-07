import { useRef, useEffect, useCallback } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const SECTION_POSITIONS = [0, -30, -60, -90, -120, -150];

interface CameraControllerProps {
  onSectionChange?: (index: number) => void;
  scrollToSection?: number | null;
}

export default function CameraController({ onSectionChange, scrollToSection }: CameraControllerProps) {
  const { camera, gl } = useThree();
  const targetZ = useRef(0);
  const currentSection = useRef(0);
  const mouseX = useRef(0);
  const mouseY = useRef(0);

  const snapToSection = useCallback((index: number) => {
    if (index < 0 || index >= SECTION_POSITIONS.length) return;
    targetZ.current = SECTION_POSITIONS[index];
    currentSection.current = index;
    onSectionChange?.(index);
  }, [onSectionChange]);

  useEffect(() => {
    if (scrollToSection !== null && scrollToSection !== undefined) {
      snapToSection(scrollToSection);
    }
  }, [scrollToSection, snapToSection]);

  useEffect(() => {
    const canvas = gl.domElement;
    let lastScroll = 0;
    const cooldown = 600;

    const handleWheel = (e: WheelEvent) => {
      // If a modal is open, let it scroll normally and don't advance sections.
      if (document.body.dataset.modalOpen === "true") return;
      e.preventDefault();
      const now = Date.now();
      if (now - lastScroll < cooldown) return;
      lastScroll = now;

      if (e.deltaY > 0 && currentSection.current < SECTION_POSITIONS.length - 1) {
        snapToSection(currentSection.current + 1);
      } else if (e.deltaY < 0 && currentSection.current > 0) {
        snapToSection(currentSection.current - 1);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.current = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY.current = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      if (document.body.dataset.modalOpen === "true") { touchStartY = 0; return; }
      touchStartY = e.touches[0].clientY;
    };
    const handleTouchEnd = (e: TouchEvent) => {
      if (document.body.dataset.modalOpen === "true") return;
      const diff = touchStartY - e.changedTouches[0].clientY;
      const now = Date.now();
      if (now - lastScroll < cooldown) return;
      lastScroll = now;

      if (Math.abs(diff) > 50) {
        if (diff > 0 && currentSection.current < SECTION_POSITIONS.length - 1) {
          snapToSection(currentSection.current + 1);
        } else if (diff < 0 && currentSection.current > 0) {
          snapToSection(currentSection.current - 1);
        }
      }
    };

    const targets: EventTarget[] = [canvas, window];
    targets.forEach((t) => t.addEventListener("wheel", handleWheel as EventListener, { passive: false }));
    window.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("touchstart", handleTouchStart, { passive: true });
    canvas.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      targets.forEach((t) => t.removeEventListener("wheel", handleWheel as EventListener));
      window.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("touchstart", handleTouchStart);
      canvas.removeEventListener("touchend", handleTouchEnd);
    };
  }, [snapToSection, gl]);

  useFrame(() => {
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ.current + 8, 0.06);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, mouseX.current * 0.4, 0.025);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, -mouseY.current * 0.25, 0.025);
  });

  return null;
}
