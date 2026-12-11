import { notFound } from "next/navigation";
import { getGalleryAlbumBySlug, getGalleryAlbums } from "@/lib/cms/content";
import Link from "next/link";
import { PhotoLightbox } from "@/components/gallery/photo-lightbox";

type GalleryAlbumPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const albums = await getGalleryAlbums();
  return albums.map((album) => ({ slug: album.slug }));
}

export default async function GalleryAlbumPage({ params }: GalleryAlbumPageProps) {
  const { slug } = await params;
  const album = await getGalleryAlbumBySlug(slug);
  if (!album) notFound();

  return (
    <div className="min-h-screen bg-[#090909]">
      <div className="mx-auto max-w-6xl px-6 py-16">

        <Link
          href="/gallery"
          className="mb-10 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold/60 transition-colors hover:text-gold"
        >
          <svg className="h-3 w-3 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          All Albums
        </Link>

        <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-gold/25 bg-gold/[0.06] px-4 py-1.5">
          <span className="block h-px w-4 bg-gold/40" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold/80">Photo Album · {album!.year}</span>
          <span className="block h-px w-4 bg-gold/40" />
        </div>

        <h1 className="gold-metallic mb-6 font-serif text-5xl font-bold leading-tight lg:text-6xl">
          {album!.title}
        </h1>

        <div className="mb-10 flex items-center gap-4">
          <div className="h-px w-16 bg-gradient-to-r from-gold/40 to-transparent" />
          <div className="h-1 w-1 rotate-45 border border-gold/40" />
          <div className="h-px w-16 bg-gradient-to-l from-gold/40 to-transparent" />
        </div>

        <PhotoLightbox
          images={album!.imageUrls.map((imageUrl, index) => ({
            src: imageUrl,
            alt: `${album!.title} photo ${index + 1}`,
            caption: album!.title,
          }))}
        />
      </div>
    </div>
  );
}
