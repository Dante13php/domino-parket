import React from 'react';
import { SectionHeading } from '../components/brand/SectionHeading.jsx';
import { Eyebrow } from '../components/brand/Eyebrow.jsx';
import { Stat } from '../components/display/Stat.jsx';
import { Button } from '../components/buttons/Button.jsx';
import { Rating } from '../components/display/Rating.jsx';
import { ProductCard } from '../components/product/ProductCard.jsx';
import { Icon } from '../ui/Icon.jsx';
import { MediaFill } from '../ui/MediaFill.jsx';
import { Container } from '../ui/Container.jsx';
import { useReveal } from '../ui/useReveal.js';
import { products, brands, testimonials, guides, projects } from '../data/data.js';

function HomeHero({ go }) {
  return (
    <section className="dp-hero">
      <MediaFill finish="oak-natural" pattern="herringbone" className="dp-hero__bg">
        <div className="dp-hero__veil" />
      </MediaFill>
      <Container wide className="dp-hero__inner">
        <div className="dp-hero__copy" data-reveal>
          <span className="dp-eyebrow dp-eyebrow--light">Премиум подови настилки · от 1998</span>
          <h1 className="dp-hero__title">Подове, които<br /><em>живеят</em> с вас.</h1>
          <p className="dp-hero__lead">Естествен паркет, инженерно дърво и винил от водещи европейски марки. Подбрани материали, прецизен монтаж и грижа за всеки детайл — за интериори с характер.</p>
          <div className="dp-hero__actions">
            <Button variant="accent" size="lg" iconRight={<Icon name="arrow-right" />} onClick={() => go('catalog')}>Разгледай колекцията</Button>
            <Button variant="outline" size="lg" className="dp-hero__ghost" onClick={() => go('contact')}>Безплатна консултация</Button>
          </div>
        </div>
      </Container>
      <div className="dp-hero__scroll"><span /></div>
    </section>
  );
}

function TrustBar() {
  const ref = useReveal();
  const stats = [
    { value: '25', suffix: '+', label: 'години опит' },
    { value: '12 000', suffix: ' м²', label: 'изложбена площ' },
    { value: '40', suffix: '+', label: 'европейски марки' },
    { value: '4.9', suffix: '/5', label: 'среден рейтинг' },
  ];
  return (
    <section className="dp-trust" ref={ref}>
      <Container wide>
        <div className="dp-trust__grid" data-reveal>
          {stats.map((s) => (
            <div key={s.label} className="dp-trust__cell">
              <Stat value={s.value} suffix={s.suffix} label={s.label} align="center" />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Featured({ go, onAdd }) {
  const ref = useReveal();
  const items = products.slice(0, 4);
  return (
    <section className="dp-section" ref={ref}>
      <Container wide>
        <div className="dp-section__head" data-reveal>
          <SectionHeading eyebrow="Избрани колекции" rule
            title={<>Дървото в неговия <em>най-добър</em> вид</>}
            description="Подбрани декори, които съчетават естествена красота с устойчивост за ежедневието." size="lg" />
          <Button variant="ghost" iconRight={<Icon name="arrow-right" />} onClick={() => go('catalog')} className="dp-section__more">Всички продукти</Button>
        </div>
        <div className="dp-grid-4" data-reveal>
          {items.map((p) => (
            <ProductCard key={p.id} name={p.name} collection={p.collection} price={p.price} oldPrice={p.oldPrice}
              unit={p.unit} finish={p.finish} rating={p.rating} reviews={p.reviews} badges={p.badges}
              onQuickView={() => go('product', p.id)} href="#"
              onClick={(e) => { e.preventDefault(); go('product', p.id); }} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function TypeCompare({ go }) {
  const ref = useReveal();
  const types = [
    { icon: 'layers', name: 'Инженерен паркет', finish: 'oak-natural', desc: 'Истински дървесен слой върху стабилна основа. Топлина на дървото със стабилност за подово отопление.', tag: 'Естествено дърво' },
    { icon: 'sun', name: 'Масивен паркет', finish: 'walnut', desc: 'Изцяло от дърво, може да се шлайфа многократно. Класиката, която живее поколения.', tag: 'Премиум' },
    { icon: 'grid', name: 'Ламиниран паркет', finish: 'ash-grey', desc: 'Достъпен, устойчив на надраскване и лесен за полагане. Реалистичен дървесен декор.', tag: 'Стойност' },
    { icon: 'droplet', name: 'SPC настилка', finish: 'ivory', desc: '100% водоустойчива минерална основа. За бани, кухни и интензивно натоварени площи.', tag: 'Водоустойчив' },
    { icon: 'leaf', name: 'Винилова настилка', finish: 'oak-light', desc: 'Топла на допир, тиха и комфортна. Луксозен винил (LVT) с автентичен вид.', tag: 'Комфорт' },
  ];
  return (
    <section className="dp-section dp-section--sand" ref={ref}>
      <Container wide>
        <div data-reveal style={{ maxWidth: 720 }}>
          <SectionHeading eyebrow="Видове настилки" rule title={<>Кой под е <em>правилният</em> за вас?</>}
            description="Всеки тип има своето място. Помагаме Ви да изберете според помещението, натоварването и бюджета." />
        </div>
        <div className="dp-types" data-reveal>
          {types.map((t) => (
            <button key={t.name} className="dp-type" onClick={() => go('catalog')}>
              <div className="dp-type__media" style={{ background: `var(--wood-${t.finish})` }}>
                <span className="dp-type__icon"><Icon name={t.icon} size={22} /></span>
              </div>
              <div className="dp-type__body">
                <span className="dp-type__tag">{t.tag}</span>
                <h3>{t.name}</h3>
                <p>{t.desc}</p>
                <span className="dp-type__link">Разгледай <Icon name="arrow-right" size={16} /></span>
              </div>
            </button>
          ))}
        </div>
      </Container>
    </section>
  );
}

function BrandsBar() {
  const ref = useReveal();
  return (
    <section className="dp-section dp-section--tight" ref={ref}>
      <Container wide>
        <div className="dp-brands__head" data-reveal>
          <Eyebrow rule>Партньорски марки</Eyebrow>
          <p>Работим единствено със сертифицирани европейски производители.</p>
        </div>
        <div className="dp-brands" data-reveal>
          {brands.map((b) => (
            <div key={b.name} className="dp-brand">
              <span className="dp-brand__name">{b.name}</span>
              <span className="dp-brand__meta">{b.country} · {b.note}</span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function WhyUs() {
  const ref = useReveal();
  const points = [
    { icon: 'ruler', h: 'Безплатно заснемане', p: 'Премерваме на място и изготвяме точна количествена сметка без ангажимент.' },
    { icon: 'hammer', h: 'Професионален монтаж', p: 'Собствени сертифицирани екипи с над 25 години опит в полагането.' },
    { icon: 'truck', h: 'Доставка в цялата страна', p: 'Сигурна доставка и съхранение на материала до деня на монтажа.' },
    { icon: 'shield', h: 'Гаранция до 30 години', p: 'Производствена и монтажна гаранция, върху която можете да разчитате.' },
  ];
  return (
    <section className="dp-why" ref={ref}>
      <Container wide className="dp-why__inner">
        <div className="dp-why__left" data-reveal>
          <SectionHeading inverse eyebrow="Защо Domino Parket" rule title={<>Повече от под — <em>грижа</em> от край до край</>}
            description="От първата консултация до последната летва. Поемаме целия процес, за да получите безупречен резултат и спокойствие." />
          <div style={{ marginTop: '2rem' }}>
            <Button variant="accent" size="lg" iconRight={<Icon name="arrow-right" />}>Запознай се с процеса</Button>
          </div>
        </div>
        <div className="dp-why__grid" data-reveal>
          {points.map((pt) => (
            <div key={pt.h} className="dp-why__card">
              <span className="dp-why__ic"><Icon name={pt.icon} size={22} /></span>
              <h4>{pt.h}</h4>
              <p>{pt.p}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Testimonials() {
  const ref = useReveal();
  return (
    <section className="dp-section" ref={ref}>
      <Container wide>
        <div data-reveal style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 3.5rem' }}>
          <SectionHeading align="center" eyebrow="Отзиви" title={<>Доверие, изградено <em>под по под</em></>} />
        </div>
        <div className="dp-quotes" data-reveal>
          {testimonials.map((q) => (
            <figure key={q.name} className="dp-quote">
              <span className="dp-quote__mark"><Icon name="quote" size={26} /></span>
              <Rating value={q.rating} size="sm" />
              <blockquote>{q.text}</blockquote>
              <figcaption><strong>{q.name}</strong><span>{q.role}</span></figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Projects() {
  const ref = useReveal();
  return (
    <section className="dp-section dp-section--sand" ref={ref}>
      <Container wide>
        <div className="dp-section__head" data-reveal>
          <SectionHeading eyebrow="Реализирани проекти" rule title={<>Видяно на <em>живо</em></>}
            description="Избрани интериори, в които нашите подове намериха своя дом." />
        </div>
        <div className="dp-projects" data-reveal>
          {projects.map((proj, i) => (
            <figure key={proj.title} className={'dp-project' + (i === 0 ? ' dp-project--lg' : '')}>
              <MediaFill finish={proj.finish} pattern={i === 0 ? 'herringbone' : 'planks'} className="dp-project__media" />
              <figcaption>
                <span className="dp-project__place"><Icon name="map-pin" size={14} /> {proj.place}</span>
                <h3>{proj.title}</h3>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Education({ go }) {
  const ref = useReveal();
  return (
    <section className="dp-section" ref={ref}>
      <Container wide>
        <div className="dp-section__head" data-reveal>
          <SectionHeading eyebrow="Ръководство за подове" rule title={<>Знание, преди <em>избора</em></>}
            description="Практични съвети от нашите специалисти — за да изберете и поддържате пода си уверено." />
          <Button variant="ghost" iconRight={<Icon name="arrow-right" />} onClick={() => go('blog')} className="dp-section__more">Към блога</Button>
        </div>
        <div className="dp-grid-3" data-reveal>
          {guides.map((a) => (
            <article key={a.title} className="dp-article" onClick={() => go('blog')}>
              <MediaFill finish={a.finish} pattern="planks" className="dp-article__media" />
              <div className="dp-article__body">
                <span className="dp-article__tag">{a.tag} · {a.read} четене</span>
                <h3>{a.title}</h3>
                <span className="dp-article__link">Прочети <Icon name="arrow-right" size={16} /></span>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

function ConsultCTA({ go }) {
  const ref = useReveal();
  return (
    <section className="dp-cta" ref={ref}>
      <MediaFill finish="oak-smoked" pattern="herringbone" className="dp-cta__bg"><div className="dp-cta__veil" /></MediaFill>
      <Container className="dp-cta__inner" data-reveal>
        <span className="dp-eyebrow dp-eyebrow--light">Безплатно · без ангажимент</span>
        <h2>Готови сме да започнем<br />вашия проект.</h2>
        <p>Заявете консултация и заснемане на място. Ще получите мостри, точна оферта и срокове — без скрити условия.</p>
        <div className="dp-cta__actions">
          <Button variant="accent" size="lg" iconRight={<Icon name="arrow-right" />} onClick={() => go('contact')}>Заяви консултация</Button>
          <a className="dp-cta__phone" href="tel:+35929621234"><Icon name="phone" size={18} /> +359 2 962 1234</a>
        </div>
      </Container>
    </section>
  );
}

export function HomeScreen({ go, onAdd }) {
  const ref = useReveal();
  return (
    <main ref={ref}>
      <HomeHero go={go} onAdd={onAdd} />
      <TrustBar />
      <Featured go={go} onAdd={onAdd} />
      <TypeCompare go={go} />
      <BrandsBar />
      <WhyUs />
      <Testimonials />
      <Projects />
      <Education go={go} />
      <ConsultCTA go={go} />
    </main>
  );
}
