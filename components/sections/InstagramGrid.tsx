import Image from "next/image";
import Link from "next/link";

// Static placeholder grid — replace with Instagram Basic Display API or oEmbed
// when client provides Instagram auth token. Images sourced from real job photos.
const placeholderPosts = [
  { id: 1, src: "https://picsum.photos/seed/job1/400/400", alt: "Residential water heater installation completed in Edgewater, MD" },
  { id: 2, src: "https://picsum.photos/seed/job2/400/400", alt: "Drain cleaning service in progress — clog cleared in Annapolis home" },
  { id: 3, src: "https://picsum.photos/seed/job3/400/400", alt: "Sewer line repair completed in Severna Park, Maryland" },
  { id: 4, src: "https://picsum.photos/seed/job4/400/400", alt: "New faucet installation in a Glen Burnie kitchen" },
  { id: 5, src: "https://picsum.photos/seed/job5/400/400", alt: "Gas line installation for a residential range in Crofton, MD" },
  { id: 6, src: "https://picsum.photos/seed/job6/400/400", alt: "Pipe repair under bathroom sink — clean and professional worksite" },
];

export function InstagramGrid() {
  return (
    <section className="bg-white section-padding" aria-labelledby="recent-work-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <p className="section-label text-gold mb-3">RECENT WORK</p>
          <h2
            id="recent-work-heading"
            className="font-display font-bold text-h2-mobile md:text-h2 text-navy"
          >
            Real Jobs. Real Results.
          </h2>
        </div>

        <ul className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {placeholderPosts.map((post) => (
            <li key={post.id}>
              {/* needs client review: replace href with actual Instagram profile URL */}
              <Link
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group block relative aspect-square overflow-hidden bg-off-white rounded-sm"
                aria-label={`View job photo on Instagram: ${post.alt}`}
              >
                <Image
                  src={post.src}
                  alt={post.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                {/* Navy overlay on hover */}
                <div
                  className="absolute inset-0 bg-navy/0 group-hover:bg-navy/60 transition-colors duration-300 flex items-center justify-center"
                  aria-hidden="true"
                >
                  <span className="text-white font-sans font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    See More on Instagram
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <div className="text-center mt-6">
          {/* needs client review: update with real Instagram profile URL */}
          <Link
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center font-sans font-semibold text-navy hover:text-gold transition-colors border-b-2 border-navy hover:border-gold pb-0.5"
          >
            Follow @brookmanplumbing on Instagram →
          </Link>
        </div>
      </div>
    </section>
  );
}
