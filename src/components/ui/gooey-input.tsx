import {
  useState,
  useRef,
  useEffect,
  useId,
  useMemo,
  useCallback,
  type ChangeEvent,
  type FormEvent,
  type KeyboardEvent,
} from "react"
import { motion } from "motion/react"
import { cn } from "@/lib/utils"

function GooeyFilter({ filterId, blur }: { filterId: string; blur: number }) {
  return (
    <svg className="absolute hidden h-0 w-0" aria-hidden>
      <defs>
        <filter id={filterId} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation={blur} result="blur" />
          <feColorMatrix
            in="blur"
            type="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -10"
            result="goo"
          />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
      </defs>
    </svg>
  )
}

function SearchIcon({ layoutId }: { layoutId: string }) {
  return (
    <motion.svg
      layoutId={layoutId}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      className="size-5 shrink-0"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </motion.svg>
  )
}

const transition = {
  duration: 0.4,
  type: "spring" as const,
  bounce: 0.25,
}

const iconBubbleVariants = {
  collapsed: { scale: 0, opacity: 0 },
  expanded: { scale: 1, opacity: 1 },
}

export interface GooeyInputClassNames {
  root?: string
  filterWrap?: string
  buttonRow?: string
  trigger?: string
  input?: string
  bubble?: string
  bubbleSurface?: string
}

export interface GooeyInputProps {
  placeholder?: string
  className?: string
  classNames?: GooeyInputClassNames
  collapsedWidth?: number
  expandedWidth?: number
  expandedOffset?: number
  gooeyBlur?: number
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  onOpenChange?: (open: boolean) => void
  /** Fires when Enter is pressed while expanded */
  onSubmit?: () => void
  disabled?: boolean
  /** Start open (useful for status / phone lookup) */
  defaultOpen?: boolean
  /** Keep typed value when collapsing */
  clearOnCollapse?: boolean
  /** Stretch to parent width instead of fixed px sizes */
  fillWidth?: boolean
  inputMode?: "text" | "tel" | "search" | "numeric"
  type?: "text" | "tel" | "search"
  "aria-label"?: string
}

export function GooeyInput({
  placeholder = "Type to search...",
  className,
  classNames,
  collapsedWidth = 115,
  expandedWidth = 200,
  expandedOffset = 50,
  gooeyBlur = 5,
  value: valueProp,
  defaultValue = "",
  onValueChange,
  onOpenChange,
  onSubmit,
  disabled = false,
  defaultOpen = false,
  clearOnCollapse = true,
  fillWidth = false,
  inputMode,
  type = "search",
  "aria-label": ariaLabel,
}: GooeyInputProps) {
  const reactId = useId()
  const safeId = reactId.replace(/:/g, "")
  const filterId = `gooey-filter-${safeId}`
  const iconLayoutId = `gooey-input-icon-${safeId}`
  const inputLayoutId = `gooey-input-field-${safeId}`

  const inputRef = useRef<HTMLInputElement>(null)
  const prevExpandedRef = useRef(defaultOpen)
  const [isExpanded, setIsExpanded] = useState(defaultOpen)
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue)

  const isControlled = valueProp !== undefined
  const searchText = isControlled ? valueProp! : uncontrolledValue

  const setSearchText = useCallback(
    (next: string) => {
      if (!isControlled) setUncontrolledValue(next)
      onValueChange?.(next)
    },
    [isControlled, onValueChange],
  )

  const setExpanded = useCallback(
    (next: boolean) => {
      setIsExpanded(next)
      onOpenChange?.(next)
    },
    [onOpenChange],
  )

  useEffect(() => {
    if (isExpanded) {
      inputRef.current?.focus()
    } else if (prevExpandedRef.current && clearOnCollapse) {
      setSearchText("")
    }
    prevExpandedRef.current = isExpanded
  }, [isExpanded, setSearchText, clearOnCollapse])

  const buttonVariants = useMemo(
    () =>
      fillWidth
        ? {
            collapsed: { width: "100%", marginLeft: 0 },
            expanded: { width: "100%", marginLeft: 0 },
          }
        : {
            collapsed: { width: collapsedWidth, marginLeft: 0 },
            expanded: { width: expandedWidth, marginLeft: expandedOffset },
          },
    [collapsedWidth, expandedWidth, expandedOffset, fillWidth],
  )

  const handleExpand = useCallback(() => {
    if (!disabled) setExpanded(true)
  }, [disabled, setExpanded])

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      setSearchText(e.target.value)
    },
    [setSearchText],
  )

  const handleBlur = useCallback(() => {
    if (!searchText) setExpanded(false)
  }, [searchText, setExpanded])

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") {
        e.preventDefault()
        onSubmit?.()
      }
    },
    [onSubmit],
  )

  const handleFormSubmit = useCallback(
    (e: FormEvent) => {
      e.preventDefault()
      onSubmit?.()
    },
    [onSubmit],
  )

  const surfaceClass =
    "bg-foreground text-background shadow-sm ring-1 ring-border/60"

  return (
    <div
      className={cn("relative flex items-center justify-center", className, classNames?.root)}
    >
      {gooeyBlur > 0 ? <GooeyFilter filterId={filterId} blur={gooeyBlur} /> : null}

      <div
        className={cn("relative flex h-14 items-center justify-center", classNames?.filterWrap)}
        style={gooeyBlur > 0 ? { filter: `url(#${filterId})` } : undefined}
      >
        <motion.div
          className={cn("flex h-14 items-center justify-center", classNames?.buttonRow)}
          variants={buttonVariants}
          initial={defaultOpen ? "expanded" : "collapsed"}
          animate={isExpanded ? "expanded" : "collapsed"}
          transition={transition}
        >
          <form
            onSubmit={handleFormSubmit}
            className={cn(
              "flex h-14 w-full cursor-pointer items-center justify-center gap-3 rounded-full px-5 text-base font-medium outline-none transition-[color,box-shadow] focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-background",
              surfaceClass,
              disabled && "pointer-events-none opacity-50",
              classNames?.trigger,
            )}
            onClick={handleExpand}
          >
            {!isExpanded ? <SearchIcon layoutId={iconLayoutId} /> : null}
            <motion.input
              layoutId={inputLayoutId}
              ref={inputRef}
              type={type}
              inputMode={inputMode}
              enterKeyHint="search"
              autoComplete={type === "tel" ? "tel" : "off"}
              value={searchText}
              onChange={handleChange}
              onBlur={handleBlur}
              onKeyDown={handleKeyDown}
              disabled={disabled || !isExpanded}
              placeholder={placeholder}
              aria-label={ariaLabel ?? placeholder}
              className={cn(
                "h-full min-w-0 flex-1 bg-transparent text-base text-background outline-none",
                isExpanded
                  ? "placeholder:text-background/50"
                  : "pointer-events-none placeholder:text-background/80",
                classNames?.input,
              )}
            />
          </form>
        </motion.div>

        <motion.div
          className={cn(
            "absolute top-1/2 left-0 flex size-14 -translate-y-1/2 items-center justify-center",
            classNames?.bubble,
          )}
          variants={iconBubbleVariants}
          initial={defaultOpen ? "expanded" : "collapsed"}
          animate={isExpanded ? "expanded" : "collapsed"}
          transition={transition}
        >
          <div
            className={cn(
              "flex size-14 items-center justify-center rounded-full",
              surfaceClass,
              classNames?.bubbleSurface,
            )}
          >
            <SearchIcon layoutId={iconLayoutId} />
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default GooeyInput
