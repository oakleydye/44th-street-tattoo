'use client'

import Image from 'next/image'
import Link from 'next/link'
import type { Artist } from '@/data/artists'
import Instagram from '@/components/icons/Instagram'

interface ArtistCardProps {
  artist: Artist
  priority?: boolean
}

export default function ArtistCard({ artist, priority = false }: ArtistCardProps) {
  return (
    <Link href={`/artists/${artist.slug}`} className="group block">
      <article className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg overflow-hidden group-hover:-translate-y-1 group-hover:shadow-[0_12px_32px_rgba(0,0,0,0.5)] group-hover:border-[#444444] transition-all duration-300">
        {/* Photo */}
        <div className="relative aspect-[3/4] overflow-hidden">
          <Image
            src={artist.photo}
            alt={`${artist.name} — ${artist.specialty} at 44th Street Tattoo in Logan, Utah`}
            fill
            priority={priority}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover grayscale-[30%] group-hover:grayscale-0 scale-100 group-hover:scale-[1.03] transition-all duration-[400ms]"
          />
        </div>

        {/* Info */}
        <div className="p-5">
          <h3
            className="text-[20px] font-[600] text-[#F5F5F5]"
            style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
          >
            {artist.name}
          </h3>

          <span className="inline-block bg-[#222222] border border-[#2A2A2A] text-[#A3A3A3] text-[11px] uppercase tracking-[0.04em] px-3 py-1 rounded-full mt-2">
            {artist.specialty}
          </span>

          <div className="mt-3 flex items-center justify-between">
            <a
              href={artist.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#6B6B6B] hover:text-[#F5F5F5] transition-colors duration-200"
              aria-label={`${artist.name} on Instagram`}
              onClick={(e) => e.stopPropagation()}
            >
              <Instagram className="w-4 h-4" />
            </a>
            <span
              className="text-[11px] uppercase tracking-[0.08em] text-[#6B6B6B] group-hover:text-[#A3A3A3] transition-colors duration-200"
              style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
            >
              View Profile →
            </span>
          </div>
        </div>
      </article>
    </Link>
  )
}
