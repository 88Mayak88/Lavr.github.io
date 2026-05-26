// Hero + Nav + About

const Nav = () => {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', on);on();
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <nav className={"nav" + (scrolled ? " scrolled" : "")}>
      <div className="wrap nav-inner">
        <a href="#top" className="logo">
          <img src="assets/logo.png" alt="Кафе Лавр" className="logo-img" />
        </a>
        <div className="nav-links">
          <a className="nav-link" href="#about">О нас</a>
          <a className="nav-link" href="#kitchen">Меню</a>
          <a className="nav-link" href="#banquets">Банкеты</a>
          <a className="nav-link" href="#gallery">Залы</a>
          <a className="nav-link" href="#reviews">Отзывы</a>
          <a className="nav-link" href="#lunch">Бизнес-ланч</a>
          <a className="nav-link" href="#contacts">Контакты</a>
        </div>
        <div className="nav-cta">
          <a href="tel:+73812484848" style={{ textAlign: 'right', textDecoration: 'none', color: 'inherit' }}>
            <div className="phone-num">+7 (3812) 48-48-48</div>
            <div className="phone-hours">Ежедневно с 10:00</div>
          </a>
          <a className="max-btn" href="https://max.ru/cafelavr" aria-label="Написать в МАКС">
            <span>Написать в&nbsp;МАКС</span>
          </a>
        </div>
      </div>
    </nav>);

};

const Hero = () =>
<section className="hero" id="top">
    <div className="hero-bg">
      <img src="assets/hero.jpg" alt="Кафе Лавр — банкетный зал" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
    </div>
    <div className="hero-overlay"></div>
    <div className="wrap hero-inner">
      <div>
        <h1 className="serif reveal in">
          Кафе «Лавр» —<br />
          место, где собираются<br />
          <em>самые тёплые вечера</em>
        </h1>
        <p className="hero-sub reveal in d1">
          Русская, европейская и кавказская кухня,<br />
          уютная атмосфера и банкетные залы для ваших событий
        </p>
        <div className="hero-rating reveal in d2">
          <div className="rating-pill">
            <I.Star /><span className="rating-num">4.7</span>
            <span className="rating-2gis">2ГИС</span>
          </div>
          <span className="rating-count">Более 780 отзывов гостей</span>
        </div>
        <div className="hero-features reveal in d2">
          <div className="feat"><div className="feat-ico"><I.Sofa size={22} /></div><div className="feat-txt">Уютная<br />атмосфера</div></div>
          <div className="feat"><div className="feat-ico"><I.Plate size={22} /></div><div className="feat-txt">Авторская<br />кухня</div></div>
          <div className="feat"><div className="feat-ico"><I.Hall size={22} /></div><div className="feat-txt">Три банкетных<br />зала</div></div>
          <div className="feat"><div className="feat-ico"><I.Delivery size={22} /></div><div className="feat-txt">Кейтеринг<br />на выезде</div></div>
          <div className="feat"><div className="feat-ico"><I.Mic size={22} /></div><div className="feat-txt">Профессиональное<br />оборудование</div></div>
        </div>
        <div className="hero-buttons reveal in d3">
          <a href="#reserve" className="btn btn-gold">Забронировать столик</a>
          <a href="#banquets" className="btn btn-ghost-dark">Рассчитать банкет</a>
        </div>
      </div>
      <aside className="glass float-card reveal in d2">
        <div className="float-card-list">
          {[
        { ic: <I.Clock />, t: 'Сегодня открыто', v: <>с 10:00</> },
        { ic: <I.Plate />, t: 'Бизнес-ланчи', v: <>по будням <small>с 12:00 до 16:00</small></> },
        { ic: <I.Hall />, t: 'Банкетные залы', v: <>3 зала · от 15 до 120 гостей</> },
        { ic: <I.Delivery />, t: 'Кейтеринг', v: <>выездное обслуживание</> },
        { ic: <I.Mic />, t: 'Профессиональное', v: <>оборудование и звук</> }].
        map((r, i) =>
        <div key={i} className="float-row">
              <div className="float-ico">{r.ic}</div>
              <div>
                <div className="float-title">{r.t}</div>
                <div className="float-val">{r.v}</div>
              </div>
            </div>
        )}
        </div>
      </aside>
    </div>
    <div className="scroll-cue"><I.ChevronDown size={28} /></div>
  </section>;


const About = () =>
<section className="about" id="about">
    <div className="wrap about-grid">
      <div className="reveal">
        <div className="eyebrow eyebrow-dark">— О нас</div>
        <h2 className="serif">Лавр — это место, где сочетаются уютная атмосфера, вкусная кухня и пространство для встреч с родными.

      </h2>
        <p className="about-lead">Здесь можно комфортно провести семейный ужин, деловую встречу, шумный корпоратив или красивую свадьбу. За двадцать лет мы научились создавать вечера, о которых хочется вспоминать.



      </p>
        <div className="about-features">
          <div className="about-feat">
            <div className="about-feat-ico"><I.Sparkle size={18} /></div>
            <div className="about-feat-title">Более 20 лет</div>
            <div className="about-feat-sub">атмосферы и гостеприимства</div>
          </div>
          <div className="about-feat">
            <div className="about-feat-ico"><I.Hall size={18} /></div>
            <div className="about-feat-title">Несколько</div>
            <div className="about-feat-sub">форматов залов</div>
          </div>
          <div className="about-feat">
            <div className="about-feat-ico"><I.Plate size={18} /></div>
            <div className="about-feat-title">Кухня</div>
            <div className="about-feat-sub">на любой вкус</div>
          </div>
          <div className="about-feat">
            <div className="about-feat-ico"><I.Mic size={18} /></div>
            <div className="about-feat-title">Качественная</div>
            <div className="about-feat-sub">аппаратура</div>
          </div>
          <div className="about-feat">
            <div className="about-feat-ico"><I.Pin size={18} /></div>
            <div className="about-feat-title">Удобное</div>
            <div className="about-feat-sub">расположение</div>
          </div>
        </div>
        <div className="about-cta">
          <a href="#contacts" className="btn btn-dark">Подробнее о кафе</a>
        </div>
      </div>
      <div className="collage reveal d2">
        <div className="c1"><img src="assets/hall1/14.jpg" alt="Главный зал" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
        <div className="c2"><img src="assets/hall1/12.jpg" alt="Сервировка стола" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
        <div className="c3"><img src="assets/hall2/03.jpg" alt="Свадебный зал" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
        <div className="c4"><img src="assets/hall1/01.jpg" alt="Праздничный зал" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
      </div>
    </div>
  </section>;


Object.assign(window, { Nav, Hero, About });