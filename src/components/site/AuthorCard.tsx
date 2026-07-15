import Link from 'next/link';
import { authorProfile } from '@/content/site';

export function AuthorCard() {
  return (
    <aside className="author-card" aria-label="Author information">
      <div className="author-avatar author-avatar-small" role="img" aria-label="Initials avatar for Britto K">
        BK
      </div>
      <div>
        <p className="section-kicker">Author</p>
        <h2>{authorProfile.name}</h2>
        <p>
          Britto K is an Artificial Intelligence and Data Science student, builder, researcher and
          writer focused on practical AI systems.
        </p>
        <Link className="text-link" href="/about-author">
          Read about Britto K
        </Link>
      </div>
    </aside>
  );
}
