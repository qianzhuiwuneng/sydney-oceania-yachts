import Image from 'next/image'
import { galleryImages } from '@/data/gallery'
import { FadeIn, SectionHeading } from '@/components/ui/FadeIn'

export function Gallery() {
  return (
    <section id="gallery" className="section-padding bg-sand-100">
      <div className="container-content">
        <FadeIn>
          <SectionHeading
            label="Gallery"
            title="Life on the Harbour"
            subtitle="Sydney Harbour at its finest — sunsets, celebrations and the art of coastal living."
          />
        </FadeIn>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {galleryImages.map((img, i) => (
            <FadeIn
              key={img.src}
              delay={i * 0.04}
              className={i === 0 ? 'col-span-2 row-span-2' : ''}
            >
              <div
                className={`relative overflow-hidden rounded-sm bg-sand-200 ${
                  i === 0 ? 'aspect-square' : 'aspect-square'
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                  sizes={i === 0 ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 768px) 50vw, 25vw'}
                />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
