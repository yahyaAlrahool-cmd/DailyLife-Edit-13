import type { ReactNode } from "react";

interface StageBodyProps {
  children: ReactNode;
  centerShort?: boolean;
  className?: string;
}

export function StageBody({ children, centerShort = false, className = "" }: StageBodyProps) {
  return (
    <main className="dh-stage-body-main min-h-0 overflow-visible">
      <div
        className={`mx-auto flex h-full min-h-0 w-full max-w-[1600px] flex-col overflow-visible px-4 py-3 sm:px-8 lg:px-10 lg:py-4 ${
          centerShort ? "justify-center pb-[6vh]" : ""
        } ${className}`}
      >
        {children}
      </div>
    </main>
  );
}
