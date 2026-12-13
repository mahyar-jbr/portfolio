'use client';

import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';
import LinkOut from './LinkOut';
import NavHover from './NavHover';
import TransitionLink from './TransitionLink';

/**
 * NavBar — the floating glass capsule. Lucent.auto() adds the liquid lens, the
 * soft press on each item, and `data-compact` (tightens scrolling down, opens
 * scrolling up). The lens follows the section in view on the home page; on other
 * pages the runtime clears it, since no item matches. Under a mouse or trackpad,
 * NavHover adds a soft pill under the item the pointer is on.
 *
 * Items keep the same <a> elements across routes (only href changes), because
 * the lens holds on to the elements it measured at wiring time.
 */
export default function NavBar({
  brand,
  items,
  pageMenus,
}: {
  brand: string;
  items: { id: string; label: string }[];
  /**
   * A page with a menu of its own (the Co-op ePortfolio, 2026-12-13), by path.
   * There the site's items stay in the capsule, hidden, so the lens keeps the
   * elements it measured for the home page, and the page's items show instead.
   */
  pageMenus?: Record<string, { label: string; href: string; newTab?: boolean }[]>;
}) {
  const pathname = usePathname();
  const home = pathname === '/';
  const menu = pageMenus?.[pathname];
  /* The first item is marked current only in the page as it first arrives
     (with scripts blocked, it wears the lens colour itself). From then on the
     kit's lens owns aria-current: marked again on a later route change, a case
     study's link to /#contact left "Work" current beside Contact, its label in
     the lens's white with no lens under it. */
  const [arrivedHome] = useState(home);
  const nav = useRef<HTMLElement>(null);
  return (
    <div className="site-nav">
      <nav ref={nav} className="lu-nav" data-compact="" data-page-menu={menu ? '' : undefined} aria-label="Main">
        {/* The name alone: the mark lives in the hero now (Mahyar, 2026-09-22). */}
        <TransitionLink className="lu-nav-brand" href={home ? '#top' : '/'}>
          {brand}
        </TransitionLink>
        {items.map((item, i) => (
          <TransitionLink
            key={item.id}
            className={menu ? 'lu-nav-item is-off' : 'lu-nav-item'}
            href={home ? `#${item.id}` : `/#${item.id}`}
            aria-current={arrivedHome && i === 0 ? 'page' : undefined}
            data-jelly="0.5"
          >
            {item.label}
          </TransitionLink>
        ))}
        {menu?.map((m) =>
          m.newTab ? (
            <LinkOut key={m.href} className="lu-nav-item" href={m.href} newTab arrow={false} data-jelly="0.5">
              {m.label}
            </LinkOut>
          ) : (
            <TransitionLink key={m.href} className="lu-nav-item" href={m.href} data-jelly="0.5">
              {m.label}
            </TransitionLink>
          ),
        )}
      </nav>
      <NavHover nav={nav} />
    </div>
  );
}
