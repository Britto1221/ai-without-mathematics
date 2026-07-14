import Link from 'next/link';
import Image from 'next/image';
import { authorProfile } from '@/content/site';

export function AuthorCard() {
  return (
    <aside className="author-card" aria-label="Author information">
      <Image
        src="/author-placeholder.webp"
        alt="Portrait placeholder for Britto K"
        width={112}
        height={112}
      />
      <div>
        <p className="section-kicker">Author</p>
        <h2>{authorProfile.name}</h2>
        <p>{authorProfile.summary}</p>
        <Link className="text-link" href="/about-author">
          Read about Britto K
        </Link>
      </div>
    </aside>
  );
}
