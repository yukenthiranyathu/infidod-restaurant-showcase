import { notFound } from 'next/navigation';
import { menuItems } from '@/lib/data';
import ProductClient from './ProductClient';

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = menuItems.find(item => item.id === id);
  
  if (!product) {
    notFound();
  }
  
  // Find related items
  const relatedItems = menuItems
    .filter(item => item.category === product.category && item.id !== product.id)
    .slice(0, 4);
  
  return (
    <ProductClient product={product} relatedItems={relatedItems} />
  );
}