import ImageGallery from 'react-image-gallery'
import 'react-image-gallery/styles/image-gallery.css'
import { Images } from 'lucide-react'
import images from './images.json'
import './gallery.scss'

const galleryItems = images.map(({ description, index, width, height }) => {
  const alt = description || `My First Steps Daycare photo ${index}`
  const thumbAlt = `Thumbnail: ${alt}`

  return {
    original: `/gallery/${index}.jpg`,
    thumbnail: `/gallery/thumbs/t${index}.jpg`,
    description: description || undefined,
    originalAlt: alt,
    thumbnailAlt: thumbAlt,
    originalWidth: String(width),
    originalHeight: String(height),
    loading: 'lazy',
    thumbnailLoading: 'lazy',
    renderItem: () => (
      <picture>
        <source srcSet={`/gallery/${index}.webp`} type='image/webp' />
        <img
          src={`/gallery/${index}.jpg`}
          alt={alt}
          width={width}
          height={height}
          loading='lazy'
          decoding='async'
          className='image-gallery-image'
        />
      </picture>
    ),
    renderThumbInner: () => (
      <picture>
        <source srcSet={`/gallery/thumbs/t${index}.webp`} type='image/webp' />
        <img
          src={`/gallery/thumbs/t${index}.jpg`}
          alt={thumbAlt}
          loading='lazy'
          decoding='async'
          className='image-gallery-thumbnail-image'
        />
      </picture>
    )
  }
})

const GalleryPage = () => {
  return (
    <div className='gallery-page'>
      <header className='page-header'>
        <span className='badge badge--honey'>
          <Images size={14} aria-hidden='true' />
          Inside Our Home &amp; Backyard
        </span>
        <h1>Photo Gallery</h1>
        <p className='page-subtitle'>
          Take a peek inside our play areas, kitchen, nap room, and sunny Outer Sunset backyard.
        </p>
      </header>

      <div className='card gallery-frame'>
        <ImageGallery
          items={galleryItems}
          showPlayButton={false}
          showFullscreenButton
          showIndex
          lazyLoad
        />
      </div>
    </div>
  )
}

export default GalleryPage
