"use client";

import { useState } from "react";
import Link from "next/link";

type Item = { slug: string; title: string; summary: string };

export function ResourceSearch({ groups }: { groups: { name: string; pages: Item[] }[] }) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const shown = groups
    .map((g) => ({
      ...g,
      pages: q
        ? g.pages.filter((p) => `${g.name} ${p.title} ${p.summary}`.toLowerCase().includes(q))
        : g.pages,
    }))
    .filter((g) => g.pages.length > 0);
  return (
    <>
      <input
        type="search"
        className="res-search"
        placeholder="Search benefits, e.g. SSI, waiver, ABLE, payee"
        aria-label="Search Definitions and Resources"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className="res-groups">
        {shown.map((group) => (
          <div key={group.name} className="res-group">
            <h2>{group.name}</h2>
            <ul>
              {group.pages.map((page) => (
                <li key={page.slug}>
                  <Link href={`/resources/${page.slug}`}>{page.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        {shown.length === 0 ? <p className="res-note">No matches. Try another word.</p> : null}
      </div>
    </>
  );
}
