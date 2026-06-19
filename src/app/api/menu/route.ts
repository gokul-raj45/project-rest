import { NextRequest, NextResponse } from 'next/server';
import { MENU_ITEMS } from '@/data/restaurant';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const dietType = searchParams.get('dietType');
  const search = searchParams.get('search');
  const available = searchParams.get('available');

  let items = [...MENU_ITEMS];

  if (category && category !== 'all') {
    items = items.filter(item => item.category === category);
  }
  if (dietType && dietType !== 'all') {
    items = items.filter(item => item.dietType === dietType);
  }
  if (search) {
    const q = search.toLowerCase();
    items = items.filter(item =>
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.tags?.some(t => t.toLowerCase().includes(q))
    );
  }
  if (available === 'true') {
    items = items.filter(item => item.available);
  }

  return NextResponse.json({
    success: true,
    count: items.length,
    items,
  });
}
