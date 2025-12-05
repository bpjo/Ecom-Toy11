import { NextResponse } from 'next/server';

export async function GET(request, { params }) {
  try {
    const { id } = params;
    
    // Fetch from backend API
    const response = await fetch(`http://localhost:4000/api/products/${id}`);
    
    if (!response.ok) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }
    
    const backendData = await response.json();
    
    // Backend returns { product: ... } so we need to extract the product
    const product = backendData.product || backendData;
    
    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }
    
    // Find related products (same category, excluding current product)
    let relatedProducts = [];
    try {
      const relatedResponse = await fetch(`http://localhost:4000/api/products?category=${encodeURIComponent(product.category)}&limit=4`);
      if (relatedResponse.ok) {
        const relatedData = await relatedResponse.json();
        const allRelated = relatedData.products || relatedData;
        relatedProducts = allRelated
          .filter(p => p._id !== product._id)
          .slice(0, 4)
          .map(p => ({
            id: p._id,
            name: p.name,
            price: p.price,
            imageSrc: p.image || '/placeholder-product.jpg',
            imageAlt: p.name,
            color: p.color || 'Various'
          }));
      }
    } catch (error) {
      console.error('Error fetching related products:', error);
    }
    
    // Transform the product data to match the frontend expectations
    const transformedProduct = {
      _id: product._id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice || (product.discount ? product.price / (1 - product.discount / 100) : null),
      discount: product.discount || 0,
      description: product.description || product.shortDescription || product.longDescription || '',
      images: product.images || [product.image || '/placeholder-product.jpg'],
      features: product.features || [],
      category: product.category,
      stock: product.stock || 0,
      specifications: {
        'Material': product.material || 'N/A',
        'Age Range': product.ageGroup || 'N/A',
        'Category': product.category || 'N/A',
        'Brand': product.brand || 'N/A',
        ...product.specifications
      },
      reviews: product.reviews || [],
      relatedProducts
    };
    
    return NextResponse.json(transformedProduct);
    
  } catch (error) {
    console.error('Error fetching product:', error);
    return NextResponse.json(
      { error: 'Failed to fetch product', details: error.message },
      { status: 500 }
    );
  }
}
