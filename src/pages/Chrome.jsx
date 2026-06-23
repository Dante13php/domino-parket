import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Logo } from '../components/brand/Logo.jsx';
import { Button } from '../components/buttons/Button.jsx';
import { IconButton } from '../components/buttons/IconButton.jsx';
import { Icon } from '../ui/Icon.jsx';
import { Container } from '../ui/Container.jsx';

const NAV = [
  { id: 'home', label: 'Начало' },
  { id: 'catalog', label: 'Продукти' },
  { id: 'brands', label: 'Марки' },
  { id: 'gallery', label: 'Вдъхновение' },
  { id: 'reviews', label: 'Отзиви' },
  { id: 'blog', label: 'Блог' },
  { id: 'contact', label: 'Контакти' },
];

export function Nav({ route, go, cartCount, onOpenCart }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);
  const active = route === 'product' ? 'catalog' : route;
  return (
    <>
      <header className={'dp-nav' + (scrolled ? ' dp-nav--scrolled' : '')}>
        <Container wide style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', height: 76 }}>
          <a href="#" onClick={(e) => { e.preventDefault(); go('home'); }} style={{ marginRight: 'auto' }}>
            <Logo size="sm" />
          </a>
          <nav className="dp-nav__links">
            {NAV.map((n) => (
              <a key={n.id} href="#" onClick={(e) => { e.preventDefault(); go(n.id); }}
                className={'dp-nav__link' + (active === n.id ? ' is-active' : '')}>{n.label}</a>
            ))}
          </nav>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <IconButton label="Търсене" variant="ghost"><Icon name="search" size={19} /></IconButton>
            <button className="dp-nav__cart" onClick={onOpenCart} aria-label="Количка за запитване">
              <Icon name="bag" size={19} />
              {cartCount > 0 && <span className="dp-nav__count">{cartCount}</span>}
            </button>
            <div className="dp-nav__cta"><Button variant="primary" size="sm" onClick={() => go('contact')}>Консултация</Button></div>
            <button className="dp-nav__burger" onClick={() => setOpen(true)} aria-label="Меню"><Icon name="menu" /></button>
          </div>
        </Container>
      </header>
      {open && createPortal(
        <div className="dp-mobile" role="dialog">
          <div className="dp-mobile__head">
            <Logo size="sm" />
            <IconButton label="Затвори" variant="ghost" onClick={() => setOpen(false)}><Icon name="x" /></IconButton>
          </div>
          <nav className="dp-mobile__links">
            {NAV.map((n) => (
              <a key={n.id} href="#" onClick={(e) => { e.preventDefault(); setOpen(false); go(n.id); }}
                className={active === n.id ? 'is-active' : ''}>{n.label}</a>
            ))}
          </nav>
          <Button variant="primary" fullWidth onClick={() => { setOpen(false); go('contact'); }}>Безплатна консултация</Button>
        </div>,
        document.body
      )}
    </>
  );
}

export function Footer({ go }) {
  const cols = [
    { h: 'Продукти', items: ['Паркет', 'Инженерен паркет', 'Ламиниран паркет', 'SPC настилка', 'Винилова настилка'] },
    { h: 'Компания', items: ['За нас', 'Марки', 'Вдъхновение', 'Отзиви', 'Блог'] },
    { h: 'Поддръжка', items: ['Контакти', 'Заяви мостра', 'Монтаж', 'Гаранция', 'Поддръжка на паркет'] },
  ];
  return (
    <footer className="dp-footer">
      <Container wide>
        <div className="dp-footer__top">
          <div className="dp-footer__brand">
            <Logo size="md" inverse />
            <p>Премиум подови настилки за дома и проекта. Естествени материали, безупречен монтаж и грижа, която остава с вас за години.</p>
            <div className="dp-footer__contact">
              <span><Icon name="phone" size={16} /> +359 2 962 1234</span>
              <span><Icon name="mail" size={16} /> studio@dominoparket.bg</span>
              <span><Icon name="map-pin" size={16} /> бул. Цариградско шосе 101, София</span>
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.h} className="dp-footer__col">
              <h4>{c.h}</h4>
              {c.items.map((i) => <a key={i} href="#" onClick={(e) => e.preventDefault()}>{i}</a>)}
            </div>
          ))}
        </div>
        <div className="dp-footer__bottom">
          <span>© 2026 Domino Parket. Всички права запазени.</span>
          <div className="dp-footer__legal">
            <a href="#" onClick={(e) => e.preventDefault()}>Общи условия</a>
            <a href="#" onClick={(e) => e.preventDefault()}>Поверителност</a>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export function QuoteDrawer({ open, items, onClose, onRemove, onQty, go }) {
  const [sent, setSent] = useState(false);
  useEffect(() => { if (!open) setSent(false); }, [open]);
  if (!open) return null;
  return (
    <div className="dp-drawer__scrim" onClick={onClose}>
      <aside className="dp-drawer" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Запитване">
        <div className="dp-drawer__head">
          <div>
            <span className="dp-eyebrow">Запитване за оферта</span>
            <h3>Вашата селекция</h3>
          </div>
          <IconButton label="Затвори" variant="ghost" onClick={onClose}><Icon name="x" /></IconButton>
        </div>

        {sent ? (
          <div className="dp-drawer__done">
            <span className="dp-drawer__doneic"><Icon name="check" size={30} stroke={2} /></span>
            <h4>Запитването е изпратено</h4>
            <p>Благодарим Ви. Наш консултант ще се свърже с Вас в рамките на 24 часа с индивидуална оферта и срокове за доставка.</p>
            <Button variant="outline" onClick={onClose}>Продължи разглеждането</Button>
          </div>
        ) : items.length === 0 ? (
          <div className="dp-drawer__empty">
            <Icon name="bag" size={34} stroke={1.4} />
            <p>Вашата селекция е празна.</p>
            <Button variant="primary" onClick={() => { onClose(); go('catalog'); }}>Разгледай продуктите</Button>
          </div>
        ) : (
          <>
            <div className="dp-drawer__list">
              {items.map((it) => (
                <div key={it.id} className="dp-drawer__item">
                  <div className="dp-drawer__thumb" style={{ background: `var(--wood-${it.finish})` }} />
                  <div className="dp-drawer__info">
                    <strong>{it.name}</strong>
                    <span>{it.price} {it.unit}</span>
                    <div className="dp-qty">
                      <button onClick={() => onQty(it.id, -1)} aria-label="По-малко"><Icon name="minus" size={14} /></button>
                      <span>{it.qty} м²</span>
                      <button onClick={() => onQty(it.id, 1)} aria-label="Повече"><Icon name="plus" size={14} /></button>
                    </div>
                  </div>
                  <button className="dp-drawer__rm" onClick={() => onRemove(it.id)} aria-label="Премахни"><Icon name="x" size={16} /></button>
                </div>
              ))}
            </div>
            <div className="dp-drawer__foot">
              <p className="dp-drawer__note">Запитването не е поръчка и не Ви обвързва. Изпращаме индивидуална оферта с точни количества и цени за монтаж.</p>
              <Button variant="primary" fullWidth size="lg" onClick={() => setSent(true)}>Изпрати запитване</Button>
              <button className="dp-drawer__link" onClick={onClose}>Продължи разглеждането</button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
