import { NextRequest, NextResponse } from 'next/server';
import { GALLERY_IMAGES } from '@/data/restaurant';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');

  let images = [...GALLERY_IMAGES];
  if (category && category !== 'all') {
    images = images.filter(img => img.category === category);
  }

  return NextResponse.json({ success: true, count: images.length, images });
}
