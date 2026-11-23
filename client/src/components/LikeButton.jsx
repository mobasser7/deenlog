import { useState } from 'react';
import { useMe, useSetLike, useLikeCount } from '../hooks/queries';

// The number only shows from this many likes up. Set to 0 to see it while testing.
const MIN_COUNT_TO_SHOW = 100;

/**
 * Heart and like count on one line, with a line of text under them. The heart
 * reads `isLiked` from the cached user, and the number reads the cached count.
 * useSetLike changes both caches before the server answers, so a click shows at
 * once and rolls back only if the request fails.
 */
export default function LikeButton() {
  // data is undefined when nobody is logged in.
  const { data } = useMe();
  const { data: likeData } = useLikeCount();
  const setLike = useSetLike();

  // Nothing is sent for logged-out visitors, so this is plain local state.
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  const isLiked = Boolean(data?.isLiked);
  const count = likeData?.count ?? 0;
  const showCount = count >= MIN_COUNT_TO_SHOW;

  function handleClick() {
    if (!data) {
      setShowLoginPrompt(true);
      return;
    }
    setShowLoginPrompt(false);
    // Send the wanted value, not "toggle", so a repeated request is safe.
    setLike.mutate(!isLiked);
  }

  // Only one message shows at a time; the first match wins.
  let message = 'Leave a like!';
  if (setLike.isError) {
    message = setLike.error.message;
  } else if (showLoginPrompt && !data) {
    message = 'Log in to leave a like';
  } else if (isLiked) {
    message = 'Thank you for your appreciation!';
  }

  return (
    <>
      <div className="like-row">
        <button
          type="button"
          className="like-button"
          aria-pressed={isLiked}
          aria-label={isLiked ? 'Remove like' : 'Like'}
          onClick={handleClick}
        >
          {/* Size and colors are temporary until the footer is styled. */}
          <svg
            viewBox="0 0 24 24"
            width="24"
            height="24"
            fill={isLiked ? 'red' : 'none'}
            stroke={isLiked ? 'red' : 'currentColor'}
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </button>
        {showCount && <span className="like-count">{count}</span>}
      </div>
      <p aria-live="polite">{message}</p>
    </>
  );
}