// Reviews + Lunch+Veranda split + Stats + Contacts + Footer

const REVIEWS = [
  {
    name: 'Ольга К.',
    meta: 'Свадьба, июнь 2025',
    txt: 'Отмечали свадьбу на 60 человек. Зал украсили красиво, кухня выше всех похвал — гости до сих пор вспоминают. Огромное спасибо персоналу за организацию!',
  },
  {
    name: 'Дмитрий М.',
    meta: 'Бизнес-ланч',
    txt: 'Хожу на ланч несколько раз в неделю. Вкусно, быстро, порции честные, цена адекватная. Атмосфера приятная даже днём. Лучшее место рядом с работой.',
  },
  {
    name: 'Анна С.',
    meta: 'Юбилей мамы',
    txt: 'Провели юбилей в малом зале. Всё на высоте: тёплый приём, отличный звук, кухня — и русская, и кавказская. Гости были в восторге. Обязательно вернёмся.',
  },
  {
    name: 'Сергей В.',
    meta: 'Семейный ужин',
    txt: 'Уютно, тихо, вкусно. Атмосфера такая, что хочется задержаться подольше. Стейк прожарили идеально, обслуживание — на уровне дорогого ресторана.',
  },
  {
    name: 'Екатерина П.',
    meta: 'Корпоратив',
    txt: 'Заказывали корпоратив на 35 человек. Шеф предложил банкетное меню под наш бюджет, всё прошло идеально. Звук и свет отработали на высшем уровне — завели даже самых тихих коллег.',
  },
  {
    name: 'Игорь Л.',
    meta: 'Доставка',
    txt: 'Заказывал доставку домой — приехало горячим, упаковано аккуратно, как в зале. Хинкали и плов — топ. Будем заказывать ещё.',
  },
];

const Reviews = () => (
  <section className="reviews" id="reviews">
    <div className="wrap">
      <div className="reviews-head reveal">
        <div className="eyebrow">— Отзывы гостей</div>
        <h2 className="serif">О нас говорят</h2>
        <div className="reviews-stats">
          <div className="rstat"><I.Star /><strong>4.7</strong> рейтинг в&nbsp;2ГИС</div>
          <div className="rstat"><strong>780+</strong> положительных отзывов</div>
          <div className="rstat"><strong>96%</strong> рекомендуют&nbsp;«Лавр»</div>
        </div>
      </div>
      <div className="review-grid">
        {REVIEWS.map((r, i) => (
          <div key={i} className="glass review-card reveal" style={{transitionDelay:`${(i%3)*80}ms`}}>
            <div className="review-stars">★★★★★</div>
            <p className="review-text">«{r.txt}»</p>
            <div className="review-author">
              <div className="avatar">{r.name[0]}</div>
              <div>
                <div className="author-name">{r.name}</div>
                <div className="author-meta">{r.meta}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Lunch = () => (
  <section className="split" id="lunch">
    <div className="split-pane lunch-pane lunch-pane-only">
      <div className="split-pane-bg">
        <img src="assets/hall2/12.jpg" alt="Бизнес-ланч в Лавре" style={{width:'100%',height:'100%',objectFit:'cover'}} />
      </div>
      <div className="split-pane-overlay"></div>
      <div className="wrap split-pane-inner">
        <div className="split-pane-content reveal">
          <div className="eyebrow eyebrow-dark">— Бизнес-ланчи</div>
          <h2 className="serif">Вкусные и&nbsp;сытные<br/>ланчи <em>каждый день</em></h2>
          <p className="lunch-lead">Полноценный обед из&nbsp;четырёх блюд за&nbsp;разумные деньги — в&nbsp;уютной атмосфере «Лавра» по&nbsp;будням с&nbsp;12:00 до&nbsp;16:00.</p>
          <div className="lunch-price">
            <span className="lunch-price-num">от 390</span>
            <span className="lunch-price-cur">₽</span>
            <span className="lunch-price-sub">суп · горячее<br/>салат · напиток</span>
          </div>
          <div className="lunch-feat">
            <div className="lunch-feat-item"><span className="dot"></span> Быстрая подача за&nbsp;15&nbsp;минут</div>
            <div className="lunch-feat-item"><span className="dot"></span> Меню меняется каждую неделю</div>
            <div className="lunch-feat-item"><span className="dot"></span> Уютная атмосфера и&nbsp;Wi-Fi</div>
            <div className="lunch-feat-item"><span className="dot"></span> По&nbsp;будням 12:00 — 16:00</div>
          </div>
          <a className="btn btn-dark split-cta" href="#kitchen">Посмотреть меню ланча</a>
        </div>
      </div>
    </div>
  </section>
);

const StatsBar = () => (
  <section className="statsbar">
    <div className="wrap stats-grid">
      <div className="stat reveal"><div className="stat-ico"><I.Star size={36}/></div><div><div className="stat-num">4.7</div><div className="stat-lbl">рейтинг в&nbsp;2ГИС</div></div></div>
      <div className="stat reveal d1"><div className="stat-ico"><I.Sparkle size={36}/></div><div><div className="stat-num">780+</div><div className="stat-lbl">положительных отзывов</div></div></div>
      <div className="stat reveal d2"><div className="stat-ico"><I.Heart size={36}/></div><div><div className="stat-num">20+</div><div className="stat-lbl">лет создаём атмосферу</div></div></div>
      <div className="stat reveal d3"><div className="stat-ico"><I.Plate size={36}/></div><div><div className="stat-num">3</div><div className="stat-lbl">кухни мира в&nbsp;меню</div></div></div>
      <div className="stat reveal d4"><div className="stat-ico"><I.Hall size={36}/></div><div><div className="stat-num">120</div><div className="stat-lbl">максимальная вместимость</div></div></div>
    </div>
  </section>
);

const Contacts = () => (
  <section className="contacts" id="contacts">
    <div className="wrap">
      <div className="contacts-head reveal">
        <div className="eyebrow">— Контакты</div>
        <h2 className="serif">Ждём вас в&nbsp;гости</h2>
      </div>
      <div className="contacts-grid">
        <div className="glass contacts-info reveal">
          <div className="cinfo-row">
            <div className="cinfo-ico"><I.Pin /></div>
            <div>
              <div className="cinfo-label">Адрес</div>
              <div className="cinfo-val">г. Омск, ул. Рождественского, 6Б<small>рядом с&nbsp;центром, парковка для&nbsp;гостей</small></div>
            </div>
          </div>
          <div className="cinfo-row">
            <div className="cinfo-ico"><I.Phone /></div>
            <div>
              <div className="cinfo-label">Телефон</div>
              <div className="cinfo-val">+7 (3812) 48-48-48<small>звонки и&nbsp;бронирование</small></div>
            </div>
          </div>
          <div className="cinfo-row">
            <div className="cinfo-ico"><I.Clock /></div>
            <div>
              <div className="cinfo-label">Часы работы</div>
              <div className="cinfo-val">Ежедневно с&nbsp;10:00<small>бронирование и&nbsp;заказ банкетов</small></div>
            </div>
          </div>
          <div className="cinfo-row">
            <div className="cinfo-ico"><I.Mail /></div>
            <div>
              <div className="cinfo-label">Почта</div>
              <div className="cinfo-val">welcome@cafelavr.ru<small>заявки на&nbsp;банкеты и&nbsp;партнёрство</small></div>
            </div>
          </div>
          <div className="contact-btns">
            <a className="btn btn-gold" href="https://yandex.ru/maps/?text=Омск+Рождественского+6Б" target="_blank" rel="noopener"><I.Route /> Маршрут</a>
            <a className="btn btn-ghost-dark" href="tel:+73812484848"><I.Phone /> Позвонить</a>
            <a className="btn btn-ghost-dark" href="https://max.ru/cafelavr" target="_blank" rel="noopener" style={{background:'rgba(201,163,106,.12)',borderColor:'rgba(201,163,106,.35)'}}>Написать в&nbsp;МАКС</a>
          </div>
        </div>
        <div className="map-frame imgph reveal d2">
          {/* Stylized static map */}
          <svg width="100%" height="100%" viewBox="0 0 800 580" preserveAspectRatio="xMidYMid slice" style={{position:'absolute',inset:0}}>
            <rect width="800" height="580" fill="#1f2a23"/>
            {/* roads grid */}
            <g stroke="#2c3a2f" strokeWidth="20">
              <path d="M-40 180 L840 220"/>
              <path d="M-40 380 L840 360"/>
              <path d="M200 -40 L240 620"/>
              <path d="M520 -40 L500 620"/>
            </g>
            <g stroke="#34453a" strokeWidth="8">
              <path d="M-40 80 L840 100"/>
              <path d="M-40 480 L840 460"/>
              <path d="M80 -40 L100 620"/>
              <path d="M380 -40 L400 620"/>
              <path d="M680 -40 L700 620"/>
            </g>
            {/* blocks */}
            <g fill="#1a2520">
              <rect x="120" y="240" width="80" height="120"/>
              <rect x="260" y="240" width="80" height="120"/>
              <rect x="420" y="240" width="80" height="120"/>
              <rect x="540" y="240" width="80" height="120"/>
              <rect x="120" y="110" width="80" height="100"/>
              <rect x="260" y="110" width="80" height="100"/>
              <rect x="420" y="110" width="80" height="100"/>
              <rect x="540" y="110" width="80" height="100"/>
              <rect x="120" y="400" width="80" height="60"/>
              <rect x="260" y="400" width="80" height="60"/>
              <rect x="420" y="400" width="80" height="60"/>
              <rect x="540" y="400" width="80" height="60"/>
            </g>
            {/* park */}
            <rect x="640" y="240" width="160" height="120" fill="#243329"/>
            <text x="720" y="305" textAnchor="middle" fill="#3d5240" fontSize="14" fontFamily="JetBrains Mono" letterSpacing="2">ПАРК</text>
            {/* Pin */}
            <g transform="translate(400, 280)">
              <circle r="34" fill="#c9a36a" opacity="0.18"/>
              <circle r="22" fill="#c9a36a" opacity="0.3"/>
              <path d="M0 -22a14 14 0 110 28 14 14 0 010-28z" fill="#c9a36a"/>
              <circle r="5" fill="#15130f"/>
              <path d="M-7 5 L0 18 L7 5" fill="#c9a36a"/>
            </g>
            <g transform="translate(420, 320)">
              <rect width="180" height="44" rx="10" fill="#15130f" stroke="#c9a36a" strokeOpacity="0.3"/>
              <text x="16" y="20" fill="#c9a36a" fontSize="10" letterSpacing="2" fontFamily="JetBrains Mono">КАФЕ «ЛАВР»</text>
              <text x="16" y="36" fill="#f4ede0" fontSize="12" fontFamily="Inter">ул. Рождественского, 6Б</text>
            </g>
          </svg>
          <div className="imgph-label" style={{position:'absolute',right:14,bottom:14,left:'auto'}}>интеграция · 2ГИС / Яндекс.Карты</div>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="footer">
    <div className="wrap footer-grid">
      <div>
        <a href="#top" className="logo footer-logo">
          <img src="assets/logo.png" alt="Кафе Лавр" className="logo-img" />
        </a>
        <p className="footer-tagline">Место, где собираются самые тёплые вечера. Кафе и&nbsp;банкетные залы в&nbsp;Омске.</p>
        <div className="footer-social">
          <a href="#" aria-label="Instagram"><I.IG /></a>
          <a href="#" aria-label="VK"><I.VK /></a>
          <a href="#" aria-label="Telegram"><I.TG /></a>
          <a href="#" aria-label="МАКС"><I.Max size={18}/></a>
        </div>
      </div>
      <div className="footer-col">
        <h4>Кафе</h4>
        <ul>
          <li><a href="#about">О нас</a></li>
          <li><a href="#kitchen">Меню</a></li>
          <li><a href="#gallery">Залы</a></li>
          <li><a href="#gallery">Кейтеринг</a></li>
          <li><a href="#lunch">Бизнес-ланч</a></li>
          <li><a href="#reviews">Отзывы</a></li>
        </ul>
      </div>
      <div className="footer-col">
        <h4>События</h4>
        <ul>
          <li><a href="#banquets">Свадьбы</a></li>
          <li><a href="#banquets">Юбилеи</a></li>
          <li><a href="#banquets">Корпоративы</a></li>
          <li><a href="#banquets">Дни рождения</a></li>
          <li><a href="#banquets">Выпускные</a></li>
        </ul>
      </div>
      <div className="footer-col">
        <h4>Контакты</h4>
        <ul>
          <li>г. Омск, ул. Рождественского, 6Б</li>
          <li>+7 (3812) 48-48-48</li>
          <li>Ежедневно с 10:00</li>
          <li>welcome@cafelavr.ru</li>
        </ul>
      </div>
    </div>
    <div className="wrap footer-bottom">
      <div>© 2026 Кафе «Лавр». Все права защищены.</div>
      <div style={{display:'flex',gap:24}}>
        <a href="#">Политика конфиденциальности</a>
        <a href="#">Публичная оферта</a>
      </div>
    </div>
  </footer>
);

Object.assign(window, { Reviews, Lunch, StatsBar, Contacts, Footer });
