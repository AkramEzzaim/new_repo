"use client";

import type { MouseEvent, ReactNode } from "react";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useTransform } from "motion/react";

type StackEntry = {
  id: number;
  content: ReactNode;
};

type StackProps = {
  cards: ReactNode[];
  randomRotation?: boolean;
  sensitivity?: number;
  sendToBackOnClick?: boolean;
  animationConfig?: {
    stiffness: number;
    damping: number;
  };
  ariaLabel?: string;
};

function CardRotate({
  children,
  onSendToBack,
  sensitivity,
  isTop,
}: {
  children: ReactNode;
  onSendToBack: () => void;
  sensitivity: number;
  isTop: boolean;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [12, -12]);
  const rotateY = useTransform(x, [-100, 100], [-12, 12]);

  return (
    <motion.div
      className="ck-stack__rotate"
      style={{ x, y, rotateX, rotateY, pointerEvents: isTop ? "auto" : "none" }}
      drag={isTop}
      dragConstraints={{ top: 0, right: 0, bottom: 0, left: 0 }}
      dragElastic={0.55}
      whileTap={isTop ? { cursor: "grabbing" } : undefined}
      onDragEnd={(_, info) => {
        if (Math.abs(info.offset.x) > sensitivity || Math.abs(info.offset.y) > sensitivity) {
          onSendToBack();
          return;
        }
        x.set(0);
        y.set(0);
      }}
      aria-hidden={!isTop}
    >
      {children}
    </motion.div>
  );
}

export function Stack({
  cards,
  randomRotation = false,
  sensitivity = 130,
  sendToBackOnClick = true,
  animationConfig = { stiffness: 240, damping: 24 },
  ariaLabel = "Card stack",
}: StackProps) {
  const makeStack = (items: ReactNode[]): StackEntry[] =>
    items.map((content, index) => ({ id: index + 1, content })).reverse();

  const [stack, setStack] = useState<StackEntry[]>(() => makeStack(cards));

  useEffect(() => {
    setStack(makeStack(cards));
  }, [cards]);

  const sendToBack = (id: number) => {
    setStack((current) => {
      const next = [...current];
      const index = next.findIndex((card) => card.id === id);
      if (index < 0) return current;
      const [card] = next.splice(index, 1);
      next.unshift(card);
      return next;
    });
  };

  return (
    <div className="ck-stack" aria-label={ariaLabel}>
      {stack.map((card, index) => {
        const isTop = index === stack.length - 1;
        const depth = stack.length - index - 1;
        const randomOffset = randomRotation ? ((card.id * 13) % 9) - 4 : 0;

        return (
          <CardRotate
            key={card.id}
            isTop={isTop}
            sensitivity={sensitivity}
            onSendToBack={() => sendToBack(card.id)}
          >
            <motion.div
              className="ck-stack__card"
              initial={false}
              animate={{
                rotateZ: depth * 2.2 + randomOffset,
                scale: 1 - depth * 0.035,
                y: depth * 3,
                transformOrigin: "90% 90%",
              }}
              transition={{
                type: "spring",
                stiffness: animationConfig.stiffness,
                damping: animationConfig.damping,
              }}
              onClick={(event: MouseEvent<HTMLDivElement>) => {
                if (!sendToBackOnClick || !isTop) return;
                if ((event.target as HTMLElement).closest("a, button")) return;
                sendToBack(card.id);
              }}
            >
              {card.content}
            </motion.div>
          </CardRotate>
        );
      })}
    </div>
  );
}
