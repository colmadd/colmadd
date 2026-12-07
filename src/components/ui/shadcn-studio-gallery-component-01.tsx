import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

export interface GalleryImage {
  src: string
  alt: string
}

export interface GallerySection {
  /** `grid` renders the images in a two-column grid, otherwise they stack. */
  type?: 'single' | 'grid'
  images: GalleryImage[]
}

export interface GalleryComponent01Props {
  /** Built-in mosaic layout. Omit when passing `children` instead. */
  sections?: GallerySection[]
  /** Custom content rendered under the heading instead of the mosaic. */
  children?: ReactNode
  /** Underlined lead-in of the heading. */
  highlight?: string
  title?: string
  description?: string
  className?: string
}

const GalleryComponent01 = ({
  sections = [],
  children,
  highlight = 'Explore our',
  title = 'Gallery',
  description = 'Explore our gallery to learn more about our amazing products and their features.',
  className
}: GalleryComponent01Props) => {
  return (
    <section className={cn('py-8 sm:py-16 lg:py-24', className)}>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        {/* Header — bold, neat, clean */}
        <div className='mb-10 space-y-3 text-center sm:mb-14 lg:mb-16'>
          <h2 className='text-[2rem] leading-[1.05] font-extrabold tracking-[-0.04em] text-slate-900 sm:text-4xl md:text-5xl lg:text-[3.25rem]'>
            <span className='relative z-1 inline-block'>
              {highlight}
              <span
                className='absolute bottom-[0.12em] left-0 -z-1 h-[0.22em] w-full rounded-sm bg-[#010180]/15'
                aria-hidden='true'
              />
            </span>{' '}
            <span className='text-[#010180]'>{title}</span>
          </h2>
          {description ? (
            <p className='mx-auto max-w-xl text-[0.95rem] font-medium leading-relaxed tracking-[-0.01em] text-slate-500 sm:text-base'>
              {description}
            </p>
          ) : null}
        </div>

        {/* Gallery grid */}
        {children ?? (
          <div className='grid gap-6 md:grid-cols-2'>
            {sections.map((section, sectionIndex) => (
              <div key={sectionIndex} className={cn(section.type === 'grid' && 'grid grid-cols-2 gap-6')}>
                {section.images.map(image => (
                  <img key={image.src} src={image.src} alt={image.alt} loading='lazy' className='rounded-lg object-cover' />
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default GalleryComponent01
