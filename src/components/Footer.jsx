export default function Footer() {
  return (
    <footer className='bg-black text-white mt-12'>
      <div className='max-w-6xl mx-auto px-4 py-6 flex flex-col sm:flex-row justify-between items-center'>
        <p>© {new Date().getFullYear()} 3011 STREETWEAR. All rights reserved.</p>
        <div className='flex space-x-4 mt-2 sm:mt-0'>
          <a
            href='https://www.facebook.com/3011streetwear'
            target='_blank'
            rel='noopener noreferrer'
            className='hover:text-red-600'
          >
            Facebook
          </a>
          <a
            href='https://www.instagram.com/3011_streetwear'
            target='_blank'
            rel='noopener noreferrer'
            className='hover:text-red-600'
          >
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}
