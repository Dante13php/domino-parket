import React from 'react';
import { Badge } from '../display/Badge.jsx';
import { Rating } from '../display/Rating.jsx';
import { IconButton } from '../buttons/IconButton.jsx';

const ID = 'dp-productcard-css';
if (typeof document !== 'undefined' && !document.getElementById(ID)) {
  const s = document.createElement('style');
  s.id = ID;
  s.textContent = `
.dp-pc{position:relative;display:flex;flex-direction:column;background:var(--color-surface);
  border:1px solid var(--color-border);border-radius:var(--radius-card);overflow:hidden;
  transition:box-shadow var(--dur-base) var(--ease-out),transform var(--dur-slow) var(--ease-luxe),border-color var(--dur-base)}
.dp-pc:hover{box-shadow:var(--shadow-lg);transform:translateY(-5px)}
.dp-pc__media{position:relative;aspect-ratio:4/5;overflow:hidden;background:var(--beige)}
.dp-pc__img,.dp-pc__fill{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;
  transition:transform var(--dur-slower) var(--ease-luxe)}
.dp-pc:hover .dp-pc__img,.dp-pc:hover .dp-pc__fill{transform:scale(1.06)}
.dp-pc__badges{position:absolute;top:0.85rem;left:0.85rem;display:flex;gap:0.4rem;z-index:2}
.dp-pc__fav{position:absolute;top:0.7rem;right:0.7rem;z-index:3;opacity:0;transform:translateY(-5px);
  transition:opacity var(--dur-base) var(--ease-out),transform var(--dur-base) var(--ease-out)}
.dp-pc:hover .dp-pc__fav,.dp-pc__fav--on{opacity:1;transform:none}
.dp-pc__fav .dp-iconbtn{background:rgba(251,249,244,0.85);backdrop-filter:blur(6px);color:var(--char-800)}
.dp-pc__fav .dp-iconbtn:hover{background:#fff}
.dp-pc__fav--on .dp-iconbtn{color:var(--color-danger)}
.dp-pc__quick{position:absolute;left:0;right:0;bottom:0;padding:0.85rem;z-index:2;
  transform:translateY(120%);transition:transform var(--dur-base) var(--ease-luxe)}
.dp-pc:hover .dp-pc__quick{transform:none}
.dp-pc__qbtn{width:100%;display:inline-flex;align-items:center;justify-content:center;gap:0.5rem;
  font-family:var(--font-sans);font-size:0.85rem;font-weight:600;cursor:pointer;
  padding:0.7rem 1rem;border:none;border-radius:var(--radius-button);
  background:rgba(30,27,23,0.9);backdrop-filter:blur(6px);color:var(--paper);
  transition:background var(--dur-fast) var(--ease-out)}
.dp-pc__qbtn:hover{background:var(--char-950)}
.dp-pc__qbtn svg{width:1rem;height:1rem}
.dp-pc__body{display:flex;flex-direction:column;gap:0.5rem;padding:1.15rem 1.2rem 1.3rem}
.dp-pc__coll{font-family:var(--font-sans);font-size:0.68rem;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:var(--color-oak)}
.dp-pc__name{font-family:var(--font-sans);font-size:1.07rem;font-weight:600;color:var(--color-heading);line-height:1.3;letter-spacing:-0.005em;margin:0}
.dp-pc__name a{transition:color var(--dur-fast) var(--ease-out)}
.dp-pc__name a:hover{color:var(--color-accent-text)}
.dp-pc__foot{display:flex;align-items:baseline;justify-content:space-between;margin-top:0.35rem}
.dp-pc__price{font-family:var(--font-serif);font-size:1.32rem;font-weight:500;color:var(--color-heading)}
.dp-pc__unit{font-family:var(--font-sans);font-size:0.76rem;color:var(--color-text-muted);font-weight:500;margin-left:0.25rem}
.dp-pc__old{font-family:var(--font-sans);font-size:0.86rem;color:var(--color-text-faint);text-decoration:line-through;margin-left:0.45rem}
`;
  document.head.appendChild(s);
}

const Heart = ({ filled }) => (
  <svg viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
  </svg>
);
const Eye = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>
  </svg>
);

export function ProductCard({
  name, collection, price, oldPrice, unit = 'лв./м²', image, finish = 'oak-natural',
  rating, reviews, badges = [], favorited = false, onFavorite, onQuickView,
  quickViewLabel = 'Бърз преглед', href = '#', className = '', ...rest
}) {
  return (
    <article className={['dp-pc', className].filter(Boolean).join(' ')} {...rest}>
      <div className="dp-pc__media">
        {image
          ? <img className="dp-pc__img" src={image} alt={name} loading="lazy" />
          : <div className="dp-pc__fill" style={{ background: `var(--wood-${finish})` }} aria-hidden="true" />}
        {badges.length > 0 && (
          <div className="dp-pc__badges">
            {badges.map((b, i) => <Badge key={i} variant={b.variant || 'solid'}>{b.label || b}</Badge>)}
          </div>
        )}
        <div className={['dp-pc__fav', favorited && 'dp-pc__fav--on'].filter(Boolean).join(' ')}>
          <IconButton label={favorited ? 'Премахни от любими' : 'Запази в любими'} size="sm" shape="circle"
            aria-pressed={favorited} onClick={(e) => { e.preventDefault(); onFavorite && onFavorite(e); }}>
            <Heart filled={favorited} />
          </IconButton>
        </div>
        {onQuickView && (
          <div className="dp-pc__quick">
            <button type="button" className="dp-pc__qbtn" onClick={(e) => { e.preventDefault(); onQuickView(e); }}>
              <Eye />{quickViewLabel}
            </button>
          </div>
        )}
      </div>
      <div className="dp-pc__body">
        {collection && <span className="dp-pc__coll">{collection}</span>}
        <h3 className="dp-pc__name"><a href={href}>{name}</a></h3>
        {rating != null && <Rating value={rating} count={reviews} size="sm" />}
        <div className="dp-pc__foot">
          <span>
            <span className="dp-pc__price">{price}</span>
            <span className="dp-pc__unit">{unit}</span>
            {oldPrice && <span className="dp-pc__old">{oldPrice}</span>}
          </span>
        </div>
      </div>
    </article>
  );
}
