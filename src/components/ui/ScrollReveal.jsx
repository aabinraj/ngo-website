import { motion } from 'framer-motion'

const variants = {
  up:    { hidden: { opacity: 0, y: 40  }, visible: { opacity: 1, y: 0  } },
  left:  { hidden: { opacity: 0, x: -40 }, visible: { opacity: 1, x: 0  } },
  right: { hidden: { opacity: 0, x: 40  }, visible: { opacity: 1, x: 0  } },
  fade:  { hidden: { opacity: 0         }, visible: { opacity: 1        } },
}

export default function ScrollReveal({
  children,
  direction = 'up',
  delay = 0,
  className = '',
}) {
  return (
    <motion.div
      variants={variants[direction]}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}