
import { motion, useAnimation } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

export function AnimatedSection({ className, children, threshold = 0.2, rootMargin = '0px 0px -50px 0px' }) {
    const controls = useAnimation()
    const ref = useRef(null)
    const [hasAnimated, setHasAnimated] = useState(false)


    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    controls.start('visible')
                    setHasAnimated(true)
                } else if (hasAnimated) {
                    controls.start('hidden')
                }
                console.log(entry)
            },
            { threshold, rootMargin }
        )

        const currentRef = ref.current
        if (currentRef) observer.observe(currentRef)

        return () => {
            if (currentRef) observer.unobserve(currentRef)
        }
    }, [controls, threshold, rootMargin, hasAnimated])

    return (
        <motion.div
            ref={ref}
            className={className}
            initial="hidden"
            animate={controls}
            variants={
                {
                    hidden: {
                        y: 100,
                        opacity: 0,
                        transition: { duration: 0 }
                    },
                    visible: {
                        y: 0,
                        opacity: 1,
                        transition: {
                            type: 'spring',
                            stiffness: 100,
                            damping: 10,
                            duration: 0.7
                        }
                    }
                }
            }
        >
            {children}
        </motion.div>
    )
}
