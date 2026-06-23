import React, { useState } from 'react';
import { ProductCard } from '../components/product/ProductCard.jsx';
import { Tag } from '../components/display/Tag.jsx';
import { Button } from '../components/buttons/Button.jsx';
import { Select } from '../components/forms/Select.jsx';
import { SectionHeading } from '../components/brand/SectionHeading.jsx';
import { Icon } from '../ui/Icon.jsx';
import { Container } from '../ui/Container.jsx';
import { useReveal } from '../ui/useReveal.js';
import { products, CATEGORIES } from '../data/data.js';

export function CatalogScreen({ go, onAdd, initialCategory }) {
  const [cat, setCat] = useState(initialCategory || 'all');
  const [sort, setSort] = useState('featured');
  const [favs, setFavs] = useState({});
  const ref = useReveal();

  const cats = [{ id: 'all', label: 'Всички' }, ...CATEGORIES.map((c) => ({ id: c.id, label: c.short }))];
  let list = products.filter((p) => cat === 'all' || p.category === cat);
  if (sort === 'price-asc') list = [...list].sort((a, b) => +a.price - +b.price);
  if (sort === 'price-desc') list = [...list].sort((a, b) => +b.price - +a.price);
  if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);

  const toggleFav = (id) => setFavs((f) => ({ ...f, [id]: !f[id] }));

  return (
    <main className="dp-catalog">
      <section className="dp-catalog__hero">
        <Container wide>
          <nav className="dp-crumbs"><a href="#" onClick={(e) => { e.preventDefault(); go('home'); }}>Начало</a><span>/</span><span>Продукти</span></nav>
          <SectionHeading eyebrow="Каталог" title={<>Всички <em>подови</em> настилки</>}
            description="Над 400 декора паркет, ламинат, инженерно дърво, SPC и винил — с филтри по вид, тон и цена." />
        </Container>
      </section>

      <Container wide className="dp-catalog__bar">
        <div className="dp-chips">
          {cats.map((c) => (
            <Tag key={c.id} selected={cat === c.id} onClick={() => setCat(c.id)}>{c.label}</Tag>
          ))}
        </div>
        <div className="dp-catalog__sort">
          <span className="dp-catalog__count">{list.length} продукта</span>
          <Select value={sort} onChange={(e) => setSort(e.target.value)} options={[
            { value: 'featured', label: 'Препоръчани' },
            { value: 'price-asc', label: 'Цена: ниска → висока' },
            { value: 'price-desc', label: 'Цена: висока → ниска' },
            { value: 'rating', label: 'Най-високо оценени' },
          ]} />
        </div>
      </Container>

      <Container wide style={{ paddingBottom: 'var(--section-y)' }}>
        <div className="dp-grid-4" ref={ref} data-reveal>
          {list.map((p) => (
            <ProductCard key={p.id} name={p.name} collection={p.collection} price={p.price} oldPrice={p.oldPrice}
              unit={p.unit} finish={p.finish} rating={p.rating} reviews={p.reviews} badges={p.badges}
              favorited={!!favs[p.id]} onFavorite={() => toggleFav(p.id)}
              onQuickView={() => go('product', p.id)} href="#"
              onClick={(e) => { e.preventDefault(); go('product', p.id); }} />
          ))}
        </div>
      </Container>

      <section className="dp-section dp-section--sand dp-section--tight">
        <Container wide style={{ textAlign: 'center' }}>
          <SectionHeading align="center" eyebrow="Не сте сигурни?" title={<>Нека изберем <em>заедно</em></>}
            description="Запазете безплатна консултация и мостри. Помагаме Ви да намерите идеалния под за вашето пространство." />
          <div style={{ marginTop: '1.8rem', display: 'flex', gap: '0.8rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button variant="primary" size="lg" onClick={() => go('contact')}>Безплатна консултация</Button>
            <Button variant="outline" size="lg">Заяви мостра</Button>
          </div>
        </Container>
      </section>
    </main>
  );
}
