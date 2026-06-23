import React, { useState } from 'react';
import { SectionHeading } from '../components/brand/SectionHeading.jsx';
import { Button } from '../components/buttons/Button.jsx';
import { Tag } from '../components/display/Tag.jsx';
import { Rating } from '../components/display/Rating.jsx';
import { Icon } from '../ui/Icon.jsx';
import { MediaFill } from '../ui/MediaFill.jsx';
import { Container } from '../ui/Container.jsx';
import { useReveal } from '../ui/useReveal.js';
import { reviews, reviewStats } from '../data/data.js';

function ReviewsSummary({ stats }) {
  return (
    <div className="dp-rsummary" data-reveal>
      <div className="dp-rsummary__score">
        <span className="dp-rsummary__num">{String(stats.average).replace('.', ',')}</span>
        <Rating value={Math.round(stats.average)} size="md" />
        <span className="dp-rsummary__count">от {stats.count} отзива</span>
        <span className="dp-rsummary__rec"><Icon name="check" size={15} stroke={2.2} /> {stats.recommend}% препоръчват</span>
      </div>
      <div className="dp-rsummary__bars">
        {stats.distribution.map((d) => (
          <div key={d.stars} className="dp-bar">
            <span className="dp-bar__label">{d.stars} <Icon name="star" size={12} fill="currentColor" /></span>
            <span className="dp-bar__track"><span className="dp-bar__fill" style={{ width: d.pct + '%' }} /></span>
            <span className="dp-bar__pct">{d.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReviewsHero({ stats, go }) {
  return (
    <section className="dp-page__hero">
      <Container wide>
        <div className="dp-crumbs" data-reveal>
          <a href="#" onClick={(e) => { e.preventDefault(); go('home'); }}>Начало</a>
          <Icon name="chevron-right" size={14} />
          <span>Отзиви</span>
        </div>
        <div className="dp-page__hero-grid">
          <div data-reveal>
            <SectionHeading eyebrow="Отзиви от клиенти" rule size="lg"
              title={<>Доверие, изградено <em>под по под</em></>}
              description="Над 480 реализирани проекта в цялата страна. Ето какво споделят клиентите ни за материалите, консултацията и монтажа." />
          </div>
          <ReviewsSummary stats={stats} />
        </div>
      </Container>
    </section>
  );
}

function ReviewCard({ r }) {
  return (
    <figure className="dp-review">
      <div className="dp-review__head">
        <span className="dp-review__avatar" style={{ background: `var(--wood-${r.finish})` }}>
          {r.name.charAt(0)}
        </span>
        <div className="dp-review__who">
          <strong>{r.name}</strong>
          <span>{r.role} · {r.location}</span>
        </div>
        {r.verified && <span className="dp-review__verified"><Icon name="check" size={13} stroke={2.4} /> Потвърдена</span>}
      </div>
      <div className="dp-review__rating">
        <Rating value={r.rating} size="sm" />
        <span className="dp-review__date">{r.date}</span>
      </div>
      <blockquote className="dp-review__text">{r.text}</blockquote>
      <figcaption className="dp-review__foot">
        <span className="dp-review__product"><Icon name="layers" size={14} /> {r.product}</span>
        <span className="dp-review__helpful"><Icon name="check" size={13} /> {r.helpful} полезен</span>
      </figcaption>
    </figure>
  );
}

const R_FILTERS = [
  { id: 'all', label: 'Всички отзиви' },
  { id: '5', label: '5 звезди' },
  { id: '4', label: '4 звезди' },
];

function ReviewList() {
  const ref = useReveal();
  const [filter, setFilter] = useState('all');
  const shown = filter === 'all' ? reviews : reviews.filter((r) => String(r.rating) === filter);
  return (
    <section className="dp-section dp-section--sand" ref={ref}>
      <Container wide>
        <div className="dp-rbar" data-reveal>
          <div className="dp-chips">
            {R_FILTERS.map((f) => (
              <Tag key={f.id} selected={filter === f.id} onClick={() => setFilter(f.id)}>{f.label}</Tag>
            ))}
          </div>
          <span className="dp-catalog__count">{shown.length} {shown.length === 1 ? 'отзив' : 'отзива'}</span>
        </div>
        <div className="dp-reviewgrid" data-reveal>
          {shown.map((r, i) => <ReviewCard key={r.name + i} r={r} />)}
        </div>
      </Container>
    </section>
  );
}

function ReviewsCTA({ go }) {
  const ref = useReveal();
  return (
    <section className="dp-cta" ref={ref}>
      <MediaFill finish="oak-smoked" pattern="herringbone" className="dp-cta__bg"><div className="dp-cta__veil" /></MediaFill>
      <Container className="dp-cta__inner" data-reveal>
        <span className="dp-eyebrow dp-eyebrow--light">Вашето мнение има значение</span>
        <h2>Присъединете се към<br />доволните ни клиенти.</h2>
        <p>Заявете консултация днес и открийте защо стотици семейства и архитекти избират Domino Parket за своите проекти.</p>
        <div className="dp-cta__actions">
          <Button variant="accent" size="lg" iconRight={<Icon name="arrow-right" />} onClick={() => go('contact')}>Заяви консултация</Button>
          <a className="dp-cta__phone" href="tel:+35929621234"><Icon name="phone" size={18} /> +359 2 962 1234</a>
        </div>
      </Container>
    </section>
  );
}

export function ReviewsScreen({ go }) {
  const ref = useReveal();
  return (
    <main ref={ref}>
      <ReviewsHero stats={reviewStats} go={go} />
      <ReviewList />
      <ReviewsCTA go={go} />
    </main>
  );
}
