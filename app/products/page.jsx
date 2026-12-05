import Link from 'next/link';

export default async function Products() {
  const res = await fetch('https://jsonplaceholder.org/comments');

  const products = await res.json();

  return (
    <div className="container">
      <div className="flex justify-center gap-4 flex-wrap">
        {products.map((product) => (
          <div key={product.id} className="bg-white p-4">
            <h1>{product.comment.slice(0, 100)}</h1>

            <h2 className="mb-2">{product.userId}</h2>

            <Link
              href={`/products/${product.id}`}
              className="bg-slate-200 p-3 rounded-2"
            >
              Go to the details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}