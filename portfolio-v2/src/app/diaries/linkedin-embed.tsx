"use client";

import { useState } from "react";
import type { LinkedInPost } from "../../content/profile";

export function LinkedInEmbed({ post }: { post: LinkedInPost }) {
  const [open, setOpen] = useState(false);

  return (
    <details
      className="editorial-embed"
      name="diaries-linkedin-embeds"
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary>View embedded post</summary>
      <a className="diary-post-link" href={post.href} target="_blank" rel="noopener noreferrer">
        View post on LinkedIn
      </a>
      {open && (
        <iframe
          referrerPolicy="strict-origin-when-cross-origin"
          src={post.embedUrl}
          title={`${post.title} — LinkedIn post by ${post.publisher}`}
        />
      )}
    </details>
  );
}
