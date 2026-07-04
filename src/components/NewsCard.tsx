'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Calendar, User, ArrowRight } from 'lucide-react';

interface NewsCardProps {
  id: string;
  title: string;
  excerpt: string;
  image_url?: string;
  author: string;
  created_at: string;
  featured?: boolean;
}

export default function NewsCard({ id, title, excerpt, image_url, author, created_at, featured }: NewsCardProps) {
  const date = new Date(created_at).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 ${
        featured ? 'lg:col-span-2 lg:grid lg:grid-cols-2' : ''
      }`}
    >
      {/* Image */}
      <div className={`overflow-hidden ${featured ? 'h-full min-h-[300px]' : 'aspect-[16/10]'}`}>
        {image_url ? (
          <img
            src={image_url}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gold/20 to-primary/20 flex items-center justify-center">
            <svg className="w-16 h-16 text-gold/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0V4" />
            </svg>
          </div>
        )}
      </div>

      {/* Content */}
      <div className={`p-6 flex flex-col ${featured ? 'justify-center' : ''}`}>
        <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {date}
          </span>
          <span className="flex items-center gap-1">
            <User className="w-3.5 h-3.5" />
            {author}
          </span>
        </div>

        <h3 className={`font-bold text-primary mb-2 group-hover:text-gold-dark transition-colors ${
          featured ? 'text-2xl' : 'text-lg'
        }`}>
          {title}
        </h3>

        <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-3">
          {excerpt}
        </p>

        <Link
          href={`/berita/${id}`}
          className="inline-flex items-center gap-1 text-gold-dark font-medium text-sm hover:text-gold transition-colors mt-auto"
        >
          Baca Selengkapnya
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </motion.article>
  );
}
