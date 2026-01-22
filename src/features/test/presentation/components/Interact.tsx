"use client"

import { Button } from "@/presentation/components/ui/button"
import { motion } from "motion/react"
import { useRef, useState } from "react"

export default function Interact() {
  const [rotate, setRotate] = useState(0)
  const draggableRef = useRef<HTMLDivElement|null>(null)

  return (
    <div className="p-4 w-full h-main">
      <h2 className="font-semibold text-2xl">Interaction Test Page</h2>
      <div className="my-8 flex space-x-8 items-center">
        <Button
          variant={"default"}
          size={"default"}
          type={"button"}
          onClick={() => {
            setRotate(prev => prev + 90)
          }}
        >
          ROTATE!
        </Button>
        <motion.div
          className="w-16 h-16 rounded-md bg-accent"
          initial={false}
          animate={{ rotate }}
          transition={{ duration: 1 }}
        />
      </div>
      <div
        className="p-1 w-full h-80 rounded-md border border-primary dark:border-muted"
      >
        <div className="w-full h-full space-x-2 space-y-2" ref={draggableRef}>
          <motion.div
            className="px-6 py-4 font-semibold inline-block rounded-md bg-accent text-accent-foreground cursor-grab"
            drag
            dragConstraints={draggableRef}
            dragElastic={0}
            dragMomentum={false}
            whileTap={{
              cursor: "grabbing"
            }}
          >
            OBJECT 1
          </motion.div>
          <motion.div
            className="px-6 py-4 font-semibold inline-block rounded-md bg-accent text-accent-foreground cursor-grab"
            drag
            dragConstraints={draggableRef}
            dragElastic={0}
            dragMomentum={false}
            whileTap={{
              cursor: "grabbing"
            }}
          >
            OBJECT 2
          </motion.div>
        </div>
      </div>
    </div>
  )
}