import { motion } from 'framer-motion';

/**
 * Editorial, warm, calm easing & spring curves tailored to Lutong Bahay.
 */
export const EASE_OUT_EDITORIAL = [0.22, 1, 0.36, 1];

export const SPRING_GENTLE = {
  type: 'spring',
  stiffness: 280,
  damping: 26,
  mass: 0.9,
};

export const SPRING_TAB = {
  type: 'spring',
  stiffness: 420,
  damping: 32,
};

export const VIEWPORT_SAFE = {
  once: true,
  amount: 0.12,
};

export const VIEWPORT_TALL = {
  once: true,
  amount: 'some',
};

/**
 * Shared Framer Motion variants
 */
export const fadeInUp = {
  hidden: {
    opacity: 0,
    y: 26,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: EASE_OUT_EDITORIAL,
    },
  },
};

export const scaleReveal = {
  hidden: {
    opacity: 0,
    y: 24,
    scale: 0.97,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.65,
      ease: EASE_OUT_EDITORIAL,
    },
  },
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.095,
      delayChildren: 0.04,
    },
  },
};

export const staggerItem = {
  hidden: {
    opacity: 0,
    y: 26,
    scale: 0.975,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.56,
      ease: EASE_OUT_EDITORIAL,
    },
  },
};

export const heroStaggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.085,
      delayChildren: 0.05,
    },
  },
};

export const heroItem = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.58,
      ease: EASE_OUT_EDITORIAL,
    },
  },
};

/**
 * Reusable scroll-triggered reveal wrapper.
 */
export function RevealOnScroll({
  children,
  className = '',
  delay = 0,
  y = 26,
  scale = 1,
  as = 'div',
  tall = false,
  ...rest
}) {
  const Component = motion[as] || motion.div;

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={tall ? VIEWPORT_TALL : VIEWPORT_SAFE}
      transition={{
        duration: 0.62,
        delay,
        ease: EASE_OUT_EDITORIAL,
      }}
      {...rest}
    >
      {children}
    </Component>
  );
}

/**
 * Scroll-triggered scale + fade reveal (ideal for featured cards & banners).
 */
export function ScaleReveal({ children, className = '', delay = 0, tall = false, ...rest }) {
  return (
    <motion.div
      className={className}
      variants={scaleReveal}
      initial="hidden"
      whileInView="visible"
      viewport={tall ? VIEWPORT_TALL : VIEWPORT_SAFE}
      transition={{
        duration: 0.65,
        delay,
        ease: EASE_OUT_EDITORIAL,
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggered container & item primitives for cards/grids.
 */
export function StaggerGroup({
  children,
  className = '',
  stagger = 0.095,
  delayChildren = 0.04,
  tall = true,
  ...rest
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={tall ? VIEWPORT_TALL : VIEWPORT_SAFE}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '', as = 'div', ...rest }) {
  const Component = motion[as] || motion.div;

  return (
    <Component className={className} variants={staggerItem} {...rest}>
      {children}
    </Component>
  );
}
