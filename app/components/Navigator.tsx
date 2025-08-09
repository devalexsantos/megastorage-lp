import Link from 'next/link';
import Image from 'next/image';

export function Navigator() {
  return (
    <div className="w-full shadow-lg p-4 z-10 bg-white fixed">
      <div className="w-full flex justify-center">
        <Link href="/" className="flex items-center">
          <Image src="/logo-mega-300.png" alt="Logo Mega Storage" width={300} height={65} />
        </Link>
      </div>
    </div>
  )
}
