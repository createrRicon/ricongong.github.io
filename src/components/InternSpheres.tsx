import { motion } from 'framer-motion';

interface InternSpheresProps {
  active: boolean;
  compact?: boolean;
}

const SPRING = {
  type: 'spring' as const,
  stiffness: 280,
  damping: 30,
  mass: 0.9,
};

export function InternSpheres({ active, compact = false }: InternSpheresProps) {
  if (compact) {
    return (
      <div className="intern-spheres" aria-hidden="true">
        <motion.div
          className="sphere sphere-1"
          animate={{
            width: active ? 220 : 185,
            height: active ? 220 : 185,
            right: active ? -45 : -55,
            top: active ? -20 : -15,
            rotate: 150,
          }}
          transition={SPRING}
        />
        <motion.div
          className="sphere sphere-2"
          animate={{
            width: active ? 190 : 165,
            height: active ? 190 : 165,
            left: active ? 8 : 16,
            top: active ? 48 : 60,
            rotate: -75,
          }}
          transition={SPRING}
        />
        <motion.div
          className="sphere sphere-3"
          animate={{
            width: active ? 150 : 125,
            height: active ? 150 : 125,
            right: active ? -18 : -10,
            top: active ? 130 : 145,
            rotate: -150,
          }}
          transition={SPRING}
        />
      </div>
    );
  }

  return (
    <div className="intern-spheres" aria-hidden="true">
      <motion.div
        className="sphere sphere-1"
        animate={{
          width: active ? 460 : 280,
          height: active ? 460 : 280,
          right: active ? -90 : -60,
          bottom: active ? -140 : -105,
          rotate: 150,
        }}
        transition={SPRING}
      />
      <motion.div
        className="sphere sphere-2"
        animate={{
          width: active ? 320 : 210,
          height: active ? 320 : 210,
          right: active ? 85 : 35,
          bottom: active ? -105 : -78,
          rotate: -75,
        }}
        transition={SPRING}
      />
      <motion.div
        className="sphere sphere-3"
        animate={{
          width: active ? 230 : 165,
          height: active ? 230 : 165,
          right: active ? 160 : 105,
          bottom: active ? -65 : -55,
          rotate: -150,
        }}
        transition={SPRING}
      />
      <motion.div
        className="sphere sphere-4"
        animate={{
          width: active ? 140 : 110,
          height: active ? 140 : 110,
          right: active ? -20 : -10,
          bottom: active ? 15 : 10,
          rotate: -15,
        }}
        transition={SPRING}
      />
    </div>
  );
}
