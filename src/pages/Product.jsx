import React, { useState } from 'react';
import { Button } from '../components/buttons/Button.jsx';
import { IconButton } from '../components/buttons/IconButton.jsx';
import { Rating } from '../components/display/Rating.jsx';
import { Accordion } from '../components/navigation/Accordion.jsx';
import { ProductCard } from '../components/product/ProductCard.jsx';
import { SectionHeading } from '../components/brand/SectionHeading.jsx';
import { Tag } from '../components/display/Tag.jsx';
import { Icon } from '../ui/Icon.jsx';
import { Container } from '../ui/Container.jsx';
import { MediaFill } from '../ui/MediaFill.jsx';
import { useReveal } from '../ui/useReveal.js';
import { products } from '../data/data.js';

export function ProductScreen({ id, go, onAdd }) {
  const p = products.find((x) => x.id === id) || products[0];
  const [active, setActive] = useState(0);
  const [qty, setQty] = useState(20);
  const [fav, setFav] = useState(false);
  const ref = useReveal();

  const patterns = ['herringbone', 'planks', 'planks'];
  const gallery = [p.finish, p.finish, p.finish];
  const related = products.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4);
  const relatedFill = related.length ? related : products.filter((x) => x.id !== p.id).slice(0, 4);

  const specs = [
    { k: 'Дебелина', v: p.thickness, ic: 'layers' },
    { k: 'Клас на износване', v: p.wear, ic: 'shield' },
    { k: 'Размер на дъска', v: p.plank, ic: 'ruler' },
    { k: 'Покритие', v: p.finishLabel, ic: 'sparkle' },
    { k: 'Монтаж', v: p.install, ic: 'hammer' },
    { k: 'Гаранция', v: p.warranty, ic: 'award' },
  ];

  const accItems = [
    { title: 'Монтаж и подготовка', content: <p>Препоръчваме монтаж от сертифициран екип. Основата трябва да е суха, равна и почистена. {p.install}. Подходящ за помещения с подово отопление при спазване на температурния режим. Оставете материала да аклиматизира 48 часа преди полагане.</p> },
    { title: 'Поддръжка и почистване', content: <p>Почиствайте с леко навлажнена кърпа и неутрален почистващ препарат за {p.finishLabel.toLowerCase()} повърхности. Избягвайте обилно количество вода и абразивни препарати. При маслени покрития освежавайте веднъж годишно със съответното масло.</p> },
    { title: 'Доставка и срокове', content: <p>Доставка в цялата страна в рамките на 3–7 работни дни според наличността. За проектни количества осигуряваме съхранение до деня на монтажа. Точните срокове потвърждаваме при изготвяне на офертата.</p> },
  ];

  return (
    <main className="dp-pdp">
      <Container wide style={{ paddingTop: '1.5rem' }}>
        <nav className="dp-crumbs">
          <a href="#" onClick={(e) => { e.preventDefault(); go('home'); }}>Начало</a><span>/</span>
          <a href="#" onClick={(e) => { e.preventDefault(); go('catalog'); }}>Продукти</a><span>/</span>
          <span>{p.name}</span>
        </nav>
      </Container>

      <Container wide className="dp-pdp__top">
        <div className="dp-pdp__gallery">
          <MediaFill finish={gallery[active]} pattern={patterns[active]} className="dp-pdp__main" />
          <div className="dp-pdp__thumbs">
            {gallery.map((g, i) => (
              <button key={i} className={'dp-pdp__thumb' + (active === i ? ' is-active' : '')}
                onClick={() => setActive(i)} aria-label={'Изглед ' + (i + 1)}
                style={{ background: `var(--wood-${g})` }} />
            ))}
          </div>
        </div>

        <div className="dp-pdp__info">
          <span className="dp-pdp__coll">{p.collection}</span>
          <h1 className="dp-pdp__name">{p.name}</h1>
          <div className="dp-pdp__meta">
            <Rating value={p.rating} count={p.reviews} size="sm" showValue />
            <span className="dp-pdp__sep" />
            <span className="dp-pdp__stock"><Icon name="check" size={15} stroke={2} /> В наличност</span>
          </div>
          <p className="dp-pdp__desc">{p.desc}</p>

          <div className="dp-pdp__tags">
            {p.tags.map((t) => <Tag key={t} isStatic>{t}</Tag>)}
          </div>

          <div className="dp-pdp__price">
            <span className="dp-pdp__amt">{p.price}</span>
            <span className="dp-pdp__unit">{p.unit}</span>
            {p.oldPrice && <span className="dp-pdp__old">{p.oldPrice} {p.unit}</span>}
          </div>

          <div className="dp-pdp__buy">
            <div className="dp-qty dp-qty--lg">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="По-малко"><Icon name="minus" size={16} /></button>
              <span>{qty} м²</span>
              <button onClick={() => setQty((q) => q + 1)} aria-label="Повече"><Icon name="plus" size={16} /></button>
            </div>
            <Button variant="primary" size="lg" iconRight={<Icon name="bag" size={18} />}
              onClick={() => onAdd(p, qty)}>Добави в количка</Button>
            <IconButton label="Запази в любими" variant="outline" shape="circle" aria-pressed={fav}
              onClick={() => setFav((f) => !f)} style={fav ? { color: 'var(--color-danger)', borderColor: 'var(--color-danger)' } : {}}>
              <Icon name="heart" fill={fav ? 'currentColor' : 'none'} />
            </IconButton>
          </div>

          <button className="dp-pdp__quote" onClick={() => go('contact')}>
            <Icon name="ruler" size={18} /> Заяви безплатна оферта с монтаж
          </button>

          <ul className="dp-pdp__perks">
            <li><Icon name="truck" size={17} /> Доставка в цялата страна</li>
            <li><Icon name="shield" size={17} /> Гаранция {p.warranty}</li>
            <li><Icon name="sparkle" size={17} /> Безплатна мостра при запитване</li>
          </ul>
        </div>
      </Container>

      <Container wide className="dp-pdp__specs" ref={ref}>
        <div data-reveal>
          <h2 className="dp-pdp__h2">Технически характеристики</h2>
          <div className="dp-specs">
            {specs.map((s) => (
              <div key={s.k} className="dp-spec">
                <span className="dp-spec__ic"><Icon name={s.ic} size={20} /></span>
                <div><span className="dp-spec__k">{s.k}</span><strong className="dp-spec__v">{s.v}</strong></div>
              </div>
            ))}
          </div>
        </div>
        <div data-reveal style={{ marginTop: '3rem', maxWidth: 760 }}>
          <Accordion items={accItems} defaultOpen={[0]} />
        </div>
      </Container>

      <section className="dp-section dp-section--sand">
        <Container wide>
          <div className="dp-section__head">
            <SectionHeading eyebrow="Може да допадне и" rule title={<>Подобни <em>декори</em></>} />
            <Button variant="ghost" iconRight={<Icon name="arrow-right" />} onClick={() => go('catalog')} className="dp-section__more">Виж всички</Button>
          </div>
          <div className="dp-grid-4">
            {relatedFill.map((r) => (
              <ProductCard key={r.id} name={r.name} collection={r.collection} price={r.price} oldPrice={r.oldPrice}
                unit={r.unit} finish={r.finish} rating={r.rating} reviews={r.reviews} badges={r.badges}
                onQuickView={() => go('product', r.id)} href="#"
                onClick={(e) => { e.preventDefault(); go('product', r.id); window.scrollTo(0, 0); }} />
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
