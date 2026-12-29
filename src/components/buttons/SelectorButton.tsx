"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { cls } from "@/lib/utils";

export type SelectorOption = {
  value: string;
  label: string;
};

interface SelectorButtonProps {
  options?: SelectorOption[];
  activeValue?: string;
  onValueChange?: (value: string) => void;
  ariaLabel?: string;
  className?: string;
}

const DEFAULT_OPTIONS: SelectorOption[] = [
  { value: "blerton", label: "Blerton" },
  { value: "noah", label: "Noah" },
];

const SelectorButton = ({
  options = DEFAULT_OPTIONS,
  activeValue: activeProp,
  onValueChange: onChangeProp,
  ariaLabel,
  className,
}: SelectorButtonProps) => {
  const [innerValue, setInnerValue] = useState(options[0]?.value ?? "");
  const activeValue = activeProp ?? innerValue;
  const hoverRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const onValueChange = (value: string) => {
    setInnerValue(value);
    onChangeProp?.(value);
  };

  const updatePosition = useCallback(() => {
    const container = containerRef.current;
    const hoverElement = hoverRef.current;
    if (!container || !hoverElement) return;

    const activeButton = container.querySelector<HTMLButtonElement>(
      `button[data-value="${CSS.escape(activeValue)}"]`,
    );
    if (!activeButton) return;

    const targetRect = activeButton.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();

    hoverElement.style.width = `${targetRect.width}px`;
    hoverElement.style.transform = `translateX(${targetRect.left - containerRect.left}px)`;
  }, [activeValue]);

  useEffect(() => {
    updatePosition();

    const container = containerRef.current;
    if (!container) return;

    const resizeObserver = new ResizeObserver(updatePosition);
    resizeObserver.observe(container);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(updatePosition);
    }

    return () => {
      resizeObserver.disconnect();
    };
  }, [updatePosition, options]);

  return (
    <div
      ref={containerRef}
      role="tablist"
      aria-label={ariaLabel}
      className={cls(
        "relative inline-flex items-center gap-1 p-1.5 card rounded-full text-foreground",
        className,
      )}
    >
      {options.map((option) => {
        const isActive = activeValue === option.value;
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            data-value={option.value}
            onClick={() => onValueChange(option.value)}
            className={cls(
              "relative z-10 min-w-[7.5rem] px-6 py-2.5 text-sm md:text-base font-medium whitespace-nowrap rounded-full cursor-pointer transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
              isActive
                ? "text-primary-cta-text"
                : "text-foreground/75 hover:text-foreground",
            )}
          >
            {option.label}
          </button>
        );
      })}
      <div
        ref={hoverRef}
        aria-hidden="true"
        className="absolute z-0 inset-y-1.5 left-0 rounded-full bg-background-accent shadow-[0_6px_18px_color-mix(in_srgb,var(--color-background-accent)_28%,transparent)] pointer-events-none transition-[transform,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
      />
    </div>
  );
};

export default SelectorButton;
