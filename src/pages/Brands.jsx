import React from 'react';
import { SectionHeading } from '../components/brand/SectionHeading.jsx';
import { Eyebrow } from '../components/brand/Eyebrow.jsx';
import { Button } from '../components/buttons/Button.jsx';
import { Badge } from '../components/display/Badge.jsx';
import { Stat } from '../components/display/Stat.jsx';
import { Icon } from '../ui/Icon.jsx';
import { MediaFill } from '../ui/MediaFill.jsx';
import { Container } from '../ui/Container.jsx';
import { useReveal } from '../ui/useReveal.js';
import { brands } from '../data/data.js';

function BrandsHero({ go }) {
  return (
    <section className="dp-page__hero">
      <Container wide>
        <div className="dp-crumbs" data-reveal>
          <a href="#" onClick={(e) => { e.preventDefault(); go('home'); }}>Начало</a>
          <Icon name="chevron-right" size={14} />
          <span>Марки</span>
        </div>
        <div className="dp-page__hero-grid">
          <div data-reveal>
            <SectionHeading eyebrow="Партньорски марки" rule size="lg"
              title={<>Имена, на които <em>се доверяваме</em></>}
              description="Работим единствено със сертифицирани европейски производители — лидери в обработката на дървото, с десетилетия традиция и доказано качество." />
          </div>
          <div className="dp-page__hero-stats" data-reveal>
            <div><Stat value="40" suffix="+" label="европейски марки" /></div>
            <div><Stat value="6" label="ексклузивни партньори" /></div>
            <div><Stat value="100" suffix="%" label="сертифицирани материали" /></div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function BrandSpotlight({ brand, go }) {
  return (
    <section className="dp-section dp-section--tight">
      <Container wide>
        <div className="dp-spotlight" data-reveal>
          <MediaFill finish={brand.finish} pattern="herringbone" className="dp-spotlight__media">
            <span className="dp-spotlight__badge">Избрана марка</span>
          </MediaFill>
          <div className="dp-spotlight__body">
            <Eyebrow>{brand.country} · от {brand.since} г.</Eyebrow>
            <h2 className="dp-spotlight__name">{brand.name}</h2>
            <p className="dp-spotlight__desc">{brand.desc}</p>
            <div className="dp-spotlight__meta">
              <div><strong>{brand.products}</strong><span>декора в наличност</span></div>
              <div><strong>{brand.tag}</strong><span>специализация</span></div>
              <div><strong>{2026 - brand.since}</strong><span>години традиция</span></div>
            </div>
            <Button variant="primary" size="lg" iconRight={<Icon name="arrow-right" />} onClick={() => go('catalog')}>
              Разгледай колекцията
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

function BrandGrid({ go }) {
  const ref = useReveal();
  return (
    <section className="dp-section dp-section--sand dp-section--tight" ref={ref}>
      <Container wide>
        <div className="dp-section__head" data-reveal>
          <SectionHeading eyebrow="Всички марки" rule title={<>Нашето <em>портфолио</em></>}
            description="Всеки продукт в каталога ни носи марката на своя производител." />
        </div>
        <div className="dp-brandcards" data-reveal>
          {brands.map((b) => (
            <article key={b.name} className="dp-brandcard" onClick={() => go('catalog')}>
              <MediaFill finish={b.finish} pattern="planks" className="dp-brandcard__media" />
              <div className="dp-brandcard__body">
                <div className="dp-brandcard__top">
                  <span className="dp-brandcard__name">{b.name}</span>
                  <Badge variant="oak">{b.country}</Badge>
                </div>
                <p className="dp-brandcard__desc">{b.desc}</p>
                <div className="dp-brandcard__foot">
                  <span className="dp-brandcard__count">{b.products} декора · от {b.since}</span>
                  <span className="dp-brandcard__link">Разгледай <Icon name="arrow-right" size={15} /></span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

function BrandPromise() {
  const ref = useReveal();
  const points = [
    { icon: 'shield', h: 'Гарантирана автентичност', p: 'Внасяме директно от производителите. Всеки артикул е оригинален, с пълна гаранция и сертификат.' },
    { icon: 'leaf', h: 'Отговорни към природата', p: 'Партньорите ни работят с FSC-сертифицирана дървесина и устойчиви производствени процеси.' },
    { icon: 'award', h: 'Селекция, не каталог', p: 'Подбираме само марки и колекции, които сами бихме поставили в дома си.' },
  ];
  return (
    <section className="dp-section dp-section--tight" ref={ref}>
      <Container wide>
        <div className="dp-promise" data-reveal>
          {points.map((pt) => (
            <div key={pt.h} className="dp-promise__card">
              <span className="dp-promise__ic"><Icon name={pt.icon} size={24} /></span>
              <h4>{pt.h}</h4>
              <p>{pt.p}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function BrandsCTA({ go }) {
  const ref = useReveal();
  return (
    <section className="dp-cta" ref={ref}>
      <MediaFill finish="walnut" pattern="herringbone" className="dp-cta__bg"><div className="dp-cta__veil" /></MediaFill>
      <Container className="dp-cta__inner" data-reveal>
        <span className="dp-eyebrow dp-eyebrow--light">Не знаете коя марка да изберете?</span>
        <h2>Ще Ви помогнем да<br />намерите своя под.</h2>
        <p>Нашите консултанти познават всяка марка в детайл. Заявете консултация и ще Ви насочим към най-подходящото решение за Вашия проект.</p>
        <div className="dp-cta__actions">
          <Button variant="accent" size="lg" iconRight={<Icon name="arrow-right" />} onClick={() => go('contact')}>Безплатна консултация</Button>
          <a className="dp-cta__phone" href="tel:+35929621234"><Icon name="phone" size={18} /> +359 2 962 1234</a>
        </div>
      </Container>
    </section>
  );
}

export function BrandsScreen({ go }) {
  const ref = useReveal();
  return (
    <main ref={ref}>
      <BrandsHero go={go} />
      <BrandSpotlight brand={brands[0]} go={go} />
      <BrandGrid go={go} />
      <BrandPromise />
      <BrandsCTA go={go} />
    </main>
  );
}
