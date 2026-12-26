export function ImageGallery({ images }: { images: { src: string; alt: string; caption?: string }[] }) {
  return <div className="ds-gallery">{images.map((image,i) => <figure key={i}><img src={image.src} alt={image.alt} loading="lazy" />{image.caption && <figcaption className="mt-1 text-sm text-muted">{image.caption}</figcaption>}</figure>)}</div>;
}
