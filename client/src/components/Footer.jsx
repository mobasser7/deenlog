import './Footer.css';
import LikeButton from './LikeButton';

/**
 * Page footer, two rows:
 * 1. A hadith with a link to its source.
 * 2. Copyright and like button.
 */
export default function Footer() {
  // Read from the date, so it never needs updating by hand.
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-hadith">
        {/* The link is inside the paragraph, so it follows the text when the text wraps. */}
        <p>
          The acts most pleasing to Allah are those which are done continuously, even if they are small.{' '}
          {/* Sahih Muslim 783b. noopener/noreferrer: the new tab gets no access to this one. */}
          <a
            href="https://sunnah.com/muslim:783b"
            target="_blank"
            rel="noopener noreferrer"
          >
            Reference ↗
          </a>
        </p>
      </div>

      <div className="footer-row">
        <div className="footer-rights">
          {/* Plain text for now; this name can become a link later. */}
          <p>© {year} Mobasser Mahatab</p>
          <p>All rights reserved</p>
        </div>

        <div className="footer-like">
          <LikeButton />
        </div>
      </div>
    </footer>
  );
}