import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-20 text-center">
      <p className="font-display text-8xl font-bold text-primary-100">404</p>
      <h1 className="mt-4 font-display text-2xl font-bold text-surface-900">Page not found</h1>
      <p className="mt-2 max-w-sm text-surface-600">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link to="/" className="btn-primary rounded-xl px-6 py-3">
          Go home
        </Link>
        <Link to="/products" className="btn-secondary rounded-xl px-6 py-3">
          Browse products
        </Link>
      </div>
    </div>
  );
}
