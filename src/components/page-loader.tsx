type PageLoaderProps = {
  /** Full-screen first paint vs inline Suspense fallback */
  fullScreen?: boolean
  label?: string
}

function Gear({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path
        fill="currentColor"
        d="M28.2 4.2h7.6l1.1 6.4a20.4 20.4 0 0 1 5.4 2.2l5.5-3.5 5.4 5.4-3.5 5.5a20.4 20.4 0 0 1 2.2 5.4l6.4 1.1v7.6l-6.4 1.1a20.4 20.4 0 0 1-2.2 5.4l3.5 5.5-5.4 5.4-5.5-3.5a20.4 20.4 0 0 1-5.4 2.2l-1.1 6.4h-7.6l-1.1-6.4a20.4 20.4 0 0 1-5.4-2.2l-5.5 3.5-5.4-5.4 3.5-5.5a20.4 20.4 0 0 1-2.2-5.4L4.2 35.8v-7.6l6.4-1.1a20.4 20.4 0 0 1 2.2-5.4L9.3 16l5.4-5.4 5.5 3.5a20.4 20.4 0 0 1 5.4-2.2l1.1-6.4ZM32 24a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z"
      />
    </svg>
  )
}

export function PageLoader({ fullScreen = true, label = "Loading" }: PageLoaderProps) {
  return (
    <div
      className={`page-loader${fullScreen ? " page-loader--screen" : " page-loader--inline"}`}
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <div className="page-loader-card">
        <img
          className="page-loader-logo"
          src="/logo.webp"
          srcSet="/logo.webp 1x, /logo.png 2x"
          alt="Colmad Auto"
          width={160}
          height={64}
          decoding="async"
        />
        <div className="page-loader-gears" aria-hidden="true">
          <Gear className="page-loader-gear page-loader-gear--lg" />
          <Gear className="page-loader-gear page-loader-gear--sm" />
        </div>
        <p className="page-loader-label">{label}</p>
      </div>
    </div>
  )
}
