export default function Header() {
  return (
    <header className="bg-black text-white">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-4 py-4">
        <h1 className="text-2xl font-bold">3011 STREETWEAR</h1>
        <nav className="space-x-6">
          <a href="#" className="hover:text-red-600 font-semibold">
            Home
          </a>
          <a href="#products" className="hover:text-red-600 font-medium">
            Products
          </a>
          <a href="#about" className="hover:text-red-600 font-medium">
            About
          </a>
        </nav>
      </div>
    </header>
  );
}
