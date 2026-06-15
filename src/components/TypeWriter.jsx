import { useEffect, useState } from 'react';

/**
 * Cycles through a list of words with a typing + deleting effect.
 */
export default function TypeWriter({
  words = [],
  typingSpeed = 90,
  deletingSpeed = 45,
  pauseTime = 1400,
  className = '',
}) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (words.length === 0) return undefined;

    // Pause when a full word is typed before deleting.
    if (!deleting && subIndex === words[index].length) {
      const timeout = setTimeout(() => setDeleting(true), pauseTime);
      return () => clearTimeout(timeout);
    }

    // Move to the next word once fully deleted.
    if (deleting && subIndex === 0) {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % words.length);
      return undefined;
    }

    const timeout = setTimeout(
      () => setSubIndex((prev) => prev + (deleting ? -1 : 1)),
      deleting ? deletingSpeed : typingSpeed
    );
    return () => clearTimeout(timeout);
  }, [subIndex, deleting, index, words, typingSpeed, deletingSpeed, pauseTime]);

  return (
    <span className={className}>
      {words[index]?.substring(0, subIndex)}
      <span className="ml-0.5 inline-block w-0.5 animate-blink bg-accent align-middle" aria-hidden="true">
        &nbsp;
      </span>
    </span>
  );
}
