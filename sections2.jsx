// Kitchen + Banquets + Gallery

// Resource resolver — uses bundled blob URLs when standalone, else falls back to relative paths
const R = (p) => (typeof window !== 'undefined' && window.__resources && window.__resources[p]) || p;

const DISHES = [
  { title: 'Блюда\u00a0на гриле', cat: 'мясо · рыба · овощи', img: R('assets/dish-dessert.jpg') },
  { title: 'Горячие\u00a0блюда', cat: 'русская и кавказская', img: R('assets/dish-drinks.jpg') },
  { title: 'Закуски', cat: 'свежие · сезонные', img: R('assets/dish-grill.jpg') },
  { title: 'Банкетное\u00a0меню', cat: 'для\u00a0мероприятий', img: R('assets/dish-banquet.jpg') },
  { title: 'Десерты', cat: 'авторские', img: R('assets/dish-hot.jpg') },
  { title: 'Напитки', cat: 'бар · вино · чай', img: R('assets/dish-snacks.jpg') },
];

const Kitchen = () => (
  <section className="kitchen noise" id="kitchen">
    <div className="wrap">
      <div className="kitchen-head reveal">
        <div>
          <div className="eyebrow">— Наша кухня</div>
          <h2 className="serif">Вкус, который<br/>хочется <em style={{fontStyle:'italic',color:'var(--gold)'}}>повторить</em></h2>
        </div>
        <div className="kitchen-nav">
          <button aria-label="prev"><I.ChevronLeft /></button>
          <button aria-label="next"><I.ChevronRight /></button>
        </div>
      </div>
      <div className="dishes">
        {DISHES.map((d, i) => (
          <div key={i} className="dish reveal" style={{transitionDelay: `${i * 60}ms`}}>
            <div className="dish-img">
              <img src={d.img} alt={d.title} loading="lazy" style={{width:'100%',height:'100%',objectFit:'cover',display:'block'}} />
            </div>
            <div className="dish-overlay"></div>
            <div className="dish-body">
              <div style={{fontSize:11,letterSpacing:'.16em',textTransform:'uppercase',color:'rgba(244,237,224,.6)',marginBottom:6}}>{d.cat}</div>
              <div className="dish-title serif">{d.title}</div>
              <div className="dish-link">Посмотреть меню</div>
            </div>
          </div>
        ))}
      </div>
      <div className="kitchen-cta-row reveal">
        <a href="#reserve" className="btn btn-gold">Закажите столик и попробуйте атмосферу «Лавра»</a>
      </div>
    </div>
  </section>
);

const EVENTS = [
  { ic: <I.Heart />, t: 'Свадьбы', cap: 'от 30 до 120 гостей' },
  { ic: <I.Briefcase />, t: 'Корпоративы', cap: 'от 20 до 100 гостей' },
  { ic: <I.Cake />, t: 'Дни рождения', cap: 'от 15 до 80 гостей' },
  { ic: <I.Crown />, t: 'Юбилеи', cap: 'от 20 до 120 гостей' },
  { ic: <I.Cap />, t: 'Выпускные', cap: 'от 20 до 100 гостей' },
];

const Banquets = () => {
  const [form, setForm] = React.useState({ name: '', phone: '', type: '', guests: '' });
  const onSubmit = (e) => { e.preventDefault(); alert('Спасибо! Мы свяжемся с вами в ближайшее время.'); };
  return (
    <section className="banquets" id="banquets">
      <div className="banquets-bg">
        <image-slot id="banquets-bg" shape="rect" placeholder="Свадьба / банкет — сервировка, вечерний свет"></image-slot>
        <div className="imgph" style={{position:'absolute',inset:0,zIndex:-1,borderRadius:0,border:0}}>
          <div style={{position:'absolute',inset:0,background:'radial-gradient(ellipse at 30% 50%, #2a3a2c 0%, #182019 70%)'}}></div>
          <div className="imgph-label">банкетный зал</div>
        </div>
      </div>
      <div className="banquets-overlay"></div>
      <div className="wrap banquets-grid">
        <div className="reveal">
          <div className="eyebrow">— Банкеты и мероприятия</div>
          <h2 className="serif">Праздники,<br/>которые <em>запоминаются</em></h2>
          <p className="banquets-sub">
            Свадьбы, юбилеи, корпоративы и семейные торжества
            в&nbsp;атмосфере уюта и&nbsp;вкуса. Залы от&nbsp;15 до&nbsp;120 гостей.
          </p>
          <div className="event-cards">
            {EVENTS.map((e, i) => (
              <div key={i} className="event-card reveal" style={{transitionDelay:`${i*50}ms`}}>
                <div className="event-ico">{e.ic}</div>
                <div className="event-title">{e.t}</div>
                <div className="event-cap">{e.cap}</div>
              </div>
            ))}
          </div>
        </div>
        <form className="glass banquet-form reveal d2" onSubmit={onSubmit} id="reserve">
          <h3>Рассчитайте ваш банкет</h3>
          <div className="field">
            <label>Имя</label>
            <input className="input" placeholder="Ваше имя" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
          </div>
          <div className="field">
            <label>Телефон</label>
            <input className="input" placeholder="+7 (___) ___-__-__" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} />
          </div>
          <div className="field">
            <label>Тип мероприятия</label>
            <select className="select" value={form.type} onChange={e=>setForm({...form,type:e.target.value})}>
              <option value="">Выберите тип</option>
              <option>Свадьба</option><option>Юбилей</option>
              <option>Корпоратив</option><option>День рождения</option>
              <option>Выпускной</option><option>Другое</option>
            </select>
          </div>
          <div className="field">
            <label>Количество гостей</label>
            <input className="input" placeholder="Например, 40" value={form.guests} onChange={e=>setForm({...form,guests:e.target.value})} />
          </div>
          <button type="submit" className="btn btn-gold form-submit">Получить расчёт</button>
          <div className="form-foot">
            <span className="check-ico"><I.Check /></span>
            Мы свяжемся с вами и&nbsp;предложим лучшие условия. Нажимая&nbsp;«Получить расчёт», вы соглашаетесь с обработкой персональных данных.
          </div>
        </form>
      </div>
    </section>
  );
};

// Tabbed album: Зал 1, Зал 2, Зал 3, Кейтеринг
const ALBUMS = {
  hall1: {
    label: 'Зал 1',
    sub: 'Свадебный · до 120 гостей',
    desc: 'Просторный светлый зал с элегантным декором и мягкой подсветкой. Идеально подходит для свадеб, юбилеев и больших торжеств.',
    cap: '40 — 120 гостей',
    photos: Array.from({length: 14}, (_, i) => R(`assets/hall1/${String(i+1).padStart(2,'0')}.jpg`)),
  },
  hall2: {
    label: 'Зал 2',
    sub: 'Премиум · до 25 гостей',
    desc: 'Камерный зал с чёрным мрамором, золотой отделкой и хрустальными люстрами. Идеален для семейных торжеств, деловых встреч и камерных банкетов.',
    cap: '15 — 25 гостей',
    photos: Array.from({length: 12}, (_, i) => R(`assets/hall2/${String(i+1).padStart(2,'0')}.jpg`)),
  },
  hall3: {
    label: 'Зал 3',
    sub: 'Уютный · до 80 гостей',
    desc: 'Тёплый зал с фактурной кладкой и мягким светом. Атмосфера домашнего праздника — для дней рождения и встреч друзей.',
    cap: '30 — 80 гостей',
    photos: [R('assets/hall3/02.jpg'),R('assets/hall3/03.jpg'),R('assets/hall3/04.jpg'),R('assets/hall3/05.jpg')],
  },
  catering: {
    label: 'Кейтеринг',
    sub: 'Выездное обслуживание',
    desc: 'Привозим праздник к вам: банкетное меню, сервировку, посуду и команду официантов. Работаем по Омску и области.',
    cap: 'Любая площадка',
    photos: Array.from({length: 10}, (_, i) => R(`assets/catering/${String(i+1).padStart(2,'0')}.jpg`)),
  },
};

const Albums = () => {
  const [tab, setTab] = React.useState('hall1');
  const [lightbox, setLightbox] = React.useState(null); // {photos, idx}
  const data = ALBUMS[tab];

  React.useEffect(() => {
    if (!lightbox) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(null);
      else if (e.key === 'ArrowRight') setLightbox(l => ({...l, idx: (l.idx + 1) % l.photos.length}));
      else if (e.key === 'ArrowLeft') setLightbox(l => ({...l, idx: (l.idx - 1 + l.photos.length) % l.photos.length}));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  return (
    <section className="gallery" id="gallery">
      <div className="wrap">
        <div className="gallery-head reveal">
          <div className="eyebrow eyebrow-dark">— Залы и кейтеринг</div>
          <h2 className="serif">Загляните внутрь «Лавра»</h2>
          <p style={{marginTop:18,fontSize:16,color:'rgba(26,24,20,.65)',maxWidth:560,marginLeft:'auto',marginRight:'auto',lineHeight:1.55}}>Выберите подходящий формат — у нас три зала для разных событий и кейтеринг на&nbsp;вашей площадке.</p>
        </div>

        <div className="album-tabs reveal">
          {Object.entries(ALBUMS).map(([key, a]) => (
            <button
              key={key}
              className={"album-tab" + (tab === key ? ' active' : '')}
              onClick={() => setTab(key)}
            >
              <span className="album-tab-label">{a.label}</span>
              <span className="album-tab-sub">{a.sub}</span>
            </button>
          ))}
        </div>

        <div className="album-meta" key={tab}>
          <div className="album-meta-left">
            <h3 className="serif album-meta-title">{data.label}</h3>
            <p className="album-meta-desc">{data.desc}</p>
          </div>
          <div className="album-meta-right">
            <div className="album-meta-stat">
              <div className="album-meta-stat-lbl">Вместимость</div>
              <div className="album-meta-stat-val">{data.cap}</div>
            </div>
            <a href="#reserve" className="btn btn-dark album-meta-cta">Забронировать</a>
          </div>
        </div>

        <div className="album-grid" key={'g-'+tab}>
          {data.photos.length > 0 ? (
            data.photos.map((src, i) => {
              // Layout: featured large tile every 7 photos
              const featured = i % 7 === 0;
              return (
                <div
                  key={src}
                  className={"album-tile" + (featured ? ' album-tile-lg' : '')}
                  onClick={() => setLightbox({ photos: data.photos, idx: i, hall: data.label })}
                >
                  <img src={src} alt={`${data.label} — фото ${i+1}`} loading="lazy" />
                  <div className="album-tile-overlay">
                    <div className="album-tile-no">{String(i+1).padStart(2,'0')} / {String(data.photos.length).padStart(2,'0')}</div>
                    <div className="album-tile-zoom">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.5"/><path d="M13.5 13.5L17 17M9 6v6M6 9h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            // Catering: image-slot placeholders for user to fill
            Array.from({length: data.slots || 8}).map((_, i) => {
              const labels = ['Сервировка стола','Канапе и закуски','Холодные блюда','Горячие блюда','Десертный стол','Welcome-зона','Барная стойка','Декор и текстиль'];
              return (
                <div key={i} className="album-tile album-tile-empty">
                  <image-slot id={`cat-${i}`} shape="rect" placeholder={`Перетащите фото: ${labels[i] || 'кейтеринг'}`}></image-slot>
                  <div className="album-tile-empty-label">
                    <div className="album-tile-no">{String(i+1).padStart(2,'0')}</div>
                    <div>{labels[i] || 'Фото кейтеринга'}</div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <button className="lightbox-close" onClick={(e) => {e.stopPropagation(); setLightbox(null);}} aria-label="Закрыть">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M5 5L19 19M19 5L5 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
          </button>
          <button className="lightbox-nav lightbox-prev" onClick={(e) => {e.stopPropagation(); setLightbox(l => ({...l, idx: (l.idx - 1 + l.photos.length) % l.photos.length}));}} aria-label="Назад">
            <I.ChevronLeft />
          </button>
          <button className="lightbox-nav lightbox-next" onClick={(e) => {e.stopPropagation(); setLightbox(l => ({...l, idx: (l.idx + 1) % l.photos.length}));}} aria-label="Вперёд">
            <I.ChevronRight />
          </button>
          <div className="lightbox-img-wrap" onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.photos[lightbox.idx]} alt="" />
            <div className="lightbox-caption">
              <span>{lightbox.hall}</span>
              <span className="lightbox-counter">{String(lightbox.idx+1).padStart(2,'0')} / {String(lightbox.photos.length).padStart(2,'0')}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

Object.assign(window, { Kitchen, Banquets, Albums });
