import React, { useState } from 'react';
import { Input } from '../components/forms/Input.jsx';
import { Textarea } from '../components/forms/Textarea.jsx';
import { Select } from '../components/forms/Select.jsx';
import { Checkbox } from '../components/forms/Checkbox.jsx';
import { Button } from '../components/buttons/Button.jsx';
import { SectionHeading } from '../components/brand/SectionHeading.jsx';
import { Icon } from '../ui/Icon.jsx';
import { Container } from '../ui/Container.jsx';
import { MediaFill } from '../ui/MediaFill.jsx';
import { useReveal } from '../ui/useReveal.js';

export function ContactScreen({ go }) {
  const [sent, setSent] = useState(false);
  const ref = useReveal();

  const info = [
    { ic: 'phone', k: 'Телефон', v: '+359 2 962 1234', s: 'Пон–Съб, 09:00–19:00' },
    { ic: 'mail', k: 'Имейл', v: 'studio@dominoparket.bg', s: 'Отговаряме до 24 часа' },
    { ic: 'map-pin', k: 'Шоурум', v: 'бул. Цариградско шосе 101, София', s: '12 000 м² изложбена площ' },
  ];

  return (
    <main className="dp-contact">
      <section className="dp-contact__hero">
        <Container wide>
          <nav className="dp-crumbs"><a href="#" onClick={(e) => { e.preventDefault(); go('home'); }}>Начало</a><span>/</span><span>Контакти</span></nav>
          <SectionHeading eyebrow="Свържете се с нас" title={<>Нека направим<br />вашия проект <em>реалност</em></>}
            description="Оставете запитване за безплатна консултация, заснемане и оферта. Наш специалист ще се свърже с Вас в рамките на 24 часа." />
        </Container>
      </section>

      <Container wide className="dp-contact__grid" ref={ref}>
        <div className="dp-contact__form" data-reveal>
          {sent ? (
            <div className="dp-form__done">
              <span className="dp-form__doneic"><Icon name="check" size={32} stroke={2} /></span>
              <h3>Благодарим Ви!</h3>
              <p>Запитването Ви е получено. Наш консултант ще се свърже с Вас в рамките на 24 часа, за да уточним детайлите и да насрочим заснемане.</p>
              <Button variant="outline" onClick={() => setSent(false)}>Изпрати ново запитване</Button>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
              <h2 className="dp-form__h">Запитване за оферта</h2>
              <div className="dp-form__row">
                <Input label="Име и фамилия" placeholder="Иван Иванов" required />
                <Input label="Телефон" placeholder="+359 88 123 4567" required />
              </div>
              <Input label="Имейл" type="email" placeholder="ivan@email.bg" />
              <div className="dp-form__row">
                <Select label="Тип настилка" placeholder="Изберете" options={[
                  { value: 'parket', label: 'Паркет' },
                  { value: 'engineered', label: 'Инженерен паркет' },
                  { value: 'laminate', label: 'Ламиниран паркет' },
                  { value: 'spc', label: 'SPC настилка' },
                  { value: 'vinyl', label: 'Винилова настилка' },
                  { value: 'unsure', label: 'Още не съм решил/а' },
                ]} />
                <Input label="Площ (прибл. м²)" placeholder="напр. 85" />
              </div>
              <Textarea label="Съобщение" rows={4} placeholder="Разкажете ни накратко за проекта — помещение, срокове, предпочитания." />
              <div className="dp-form__check">
                <Checkbox label="Желая и оферта за професионален монтаж" />
                <Checkbox label="Съгласен/на съм с обработката на личните ми данни" />
              </div>
              <Button type="submit" variant="primary" size="lg" fullWidth iconRight={<Icon name="arrow-right" />}>Изпрати запитване</Button>
              <p className="dp-form__fine">Запитването е безплатно и не Ви обвързва с поръчка.</p>
            </form>
          )}
        </div>

        <aside className="dp-contact__side" data-reveal>
          <MediaFill finish="oak-natural" pattern="herringbone" className="dp-contact__img" />
          <div className="dp-contact__info">
            {info.map((i) => (
              <div key={i.k} className="dp-cinfo">
                <span className="dp-cinfo__ic"><Icon name={i.ic} size={20} /></span>
                <div>
                  <span className="dp-cinfo__k">{i.k}</span>
                  <strong>{i.v}</strong>
                  <span className="dp-cinfo__s">{i.s}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="dp-contact__hours">
            <span><Icon name="clock" size={16} /> Работно време</span>
            <div><span>Понеделник – Петък</span><strong>09:00 – 19:00</strong></div>
            <div><span>Събота</span><strong>10:00 – 16:00</strong></div>
            <div><span>Неделя</span><strong>Почивен ден</strong></div>
          </div>
        </aside>
      </Container>
    </main>
  );
}
