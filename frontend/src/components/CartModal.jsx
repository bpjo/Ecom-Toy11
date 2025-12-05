import { useRouter } from 'next/navigation';

export default function CartModal({ isOpen, onClose, product }) {
  const router = useRouter();
  
  if (!isOpen) return null;
  
  const handleViewCart = () => {
    onClose();
    router.push('/cart');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white p-6 rounded-lg max-w-sm w-full shadow-xl">
        <div className="flex items-center mb-4">
          <svg 
            className="h-6 w-6 text-green-500 mr-2" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M5 13l4 4L19 7" 
            />
          </svg>
          <h3 className="text-lg font-bold">Added to Cart</h3>
        </div>
        <p className="mb-6">{product?.name} has been added to your cart.</p>
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 bg-gray-100 text-gray-800 py-2 px-4 rounded-md hover:bg-gray-200 transition-colors"
          >
            Continue Shopping
          </button>
          <button
            onClick={handleViewCart}
            className="flex-1 bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 transition-colors"
          >
            View Cart
          </button>
        </div>
      </div>
    </div>
  );
}
