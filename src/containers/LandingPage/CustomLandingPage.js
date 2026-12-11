import React from 'react';
import { NamedLink } from '../../components';
import TopbarContainer from '../TopbarContainer/TopbarContainer';
import FooterContainer from '../FooterContainer/FooterContainer';
import { LayoutComposer } from '../../components';

import css from './CustomLandingPage.module.css';
import constructionCardImg from '../../assets/construction-card.jpg';
import agricultureCardImg from '../../assets/agriculture-card.jpg';

// ─── SVG Icons ────────────────────────────────────────────────
const IconSearch = () => (
  <svg className={css.searchIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

// ─── Category Icon Images (from reference) ─────────────────
const CAT_IMAGES = {
  buckets: 'data:image/jpeg;base64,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',
  loaderBuckets: 'data:image/jpeg;base64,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',
  blades: 'data:image/jpeg;base64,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',
  augers: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/2wBDAQMEBAUEBQkFBQkUDQsNFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBT/wAARCABQAFADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD9TcyAffB9DtzSjzD3Ueox/wDXp1FArjcvz8y4PTjv+dBLnow/75/+vTqKBiFn7Ef98mm5kz98evT9Pp70+igBpLHjcP8AgI5/WkLSDjcMY64zzzz/ACp9FFhcwws/TcM9hjk0xXk2qAwBx1Iz+PX+tTZozU6dytQoooqhBVS51KC2fZ9+X+4lU9QvnZnhgby1X78v/sq1WSHYnyr8lAFptXnf7sMa/wC+9NTVblPvQRP/ALjVx3xP+IWn/CvwBrXirUtr2ulwebs8xYvNbftVN7f7TVxv7Nf7QGn/ALQfg661S2jht7uwufs88VvLuX+8jru+bb/vUAe2w6rBM2190L/3Hq9XPuium1vnSp7O+azdI5G3wN912/hoA2aKKKACqmpXLW1q7L99vlWrdZOsPvuII/8AZZ6AKqJsTbT99Mo30AcH+0FpOma58EvG9pqtvDd2jaPcP5Nwu9CypuT/AIFvWvFv+CcvhvT9H/Z9S+trOCG6v9Rlee4Rfnl27Nm9/wDYrjv24PhPJfWWu+J7X4lRw3FrA11/wjGrXy7EVU+5Au9WX/d218ofs9/tM+LPgykVtbahd3/m+VL/AGYn/HvLuT7nlf8As/3qAP2FodN67Wqvpt61/ptpdNA1s88CytE/34nZd2yrdAF/SrgTW3ls294/lNXqx9L+S+df70dbFABWTq67Z7d/Xcta1VtSt2ubZlX76/MtAGRRQj703UUAfm5/wUQi09fEWqvffBu/huJV/deNEuf3M/y/63ZEv/ob18+fsk/EWD4F6xFrN94atNeXcsssV2/zxf7cT/36+4/2z/2tL74daX4j8GRfDfV9VtNRsJbL+3LuVIrH96mzenyPu2b/AOPbXwL+yfc3dh8RtCvE8NL4nvYr6LzdPu1+0Iy7/v7Pur8vzUAft1ZXMF5ZW9zBuSK4iWVEZfn+Zd1TUxPnTdQ77E3N9ygCfS13Xzf7MdbNUNHi2weayhWl+b/gP8NX6ACiiigDLv7Jo3aeFdyv95F/9Cqmjq671bfXQVTudNhuH3fNFL/fSgDyj43+HtV8Q+ANVs9DsbS/1C4gaJYbtfkdGTbXi/7EP7MF98FvCSS+IbaO21j7mxG3/L/v19Zvo9zj5Z43/wB9aRNIuf4p4U/3EoAgd1RdzN8lS2dg1+6SSrst0+6n96rVtpEMLb5Wa5f/AG//AImtGgAooooA/9k=',
  grapples: 'data:image/jpeg;base64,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',
  forks: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAUDBAQEAwUEBAQFBQUGBwwIBwcHBw8LCwkMEQ8SEhEPERETFhwXExQaFRERGCEYGh0dHx8fExciJCIeJBweHx7/2wBDAQUFBQcGBw4ICA4eFBEUHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh7/wAARCABQAFADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD7KprsqIXdgqqMkk4AFOrzP4/eKxonhtNGtlea81MFWijPztCCFZR/tSMyRD3kJ7UAUtV+PvgbS9XfT765S3cBXQTXlvE7IwyrbHkBAYEEA84IyBmr9j8bPA12QI71uf7skMn/AKBI1eTfA/wbb2fxu+JWm+IIbXVrldNtZLhriBZE890DPsDA4UFio/2VFcAfBfhyT9jmDVm0PSzq0WtLGL82iefs+07dpkxuxjjGelAH1rbfEXwlOoK6hMuf71nN/MLirsHjTwpMcDX7BD6Sy+Wf/HsV89+IPhL4AX9pfwnoEHhiztdGv/D89xc2lqzwK8yFtr5RgQRx0PavP5/BVtZ/Bfx/4ktNR1y31bRPEklpZSR6tcBEtxNGAhTfhsKzDJ56elAH21p+o6fqKM9hfWt2qHDGCZZAPrgmrVfL3gC5u/hf+0jH4SvdX1C+0LxDpkMmnSX9yZpI2I5QucZxIDj2b619Q0AFFFFACHpXzjNq/wDbv7VWm6bd20jCz1SeMmRw0brBZu8IRcfLsdmc5JyxzxgV734r1yx8N+HL/XdSYraWUJllIIBwO2SQBkkDkgetfJuneMNOs/2j4PFl+Gg09dQvJJdrpIUD2xjXkHDfMR0J60Aen/DuQH9p/wCK6E9NPtD/AOQxXmSSf8YQyPn/AJjx/wDSzFczr/xNubXxjrXi7SLW5ttQ1a/lt7ue31FohJDEsXlLsAZeAx9z1PpVu31iCX9k8+CYklfXH1U3Sw/IAYjc+YG3btv3ecde2KAPdvEZ/wCMsfAa/wDUtXh/U15jqLj/AIZ2+MLf3fFVwP8AyJFXSa1450G6/aI8JeLoZbk6Np2h3Nnczm3bKSuTtGz7xz6gEV5/feIdNg+DXxD0O/S9WXWvFEl5EiREM1ozxneGPyqSFI+bkZzg9CAXP2xhdQeKfDmr6fIsV1pOlx32e7KskabQfX95n8K+sfB2oy6v4T0nVZ1Cy3dlFO4HQMyAn9a+Fvif4nvvF99qy3A1G7urOxl0+DekTb41uImHESLg4jJJNfbnwwIb4ceHGHQ6Zbn/AMhigDo6KKKAPPP2jhbN8FvEUV2gkhlhjjePdt3gyoCoPYkZ5r4f03wzrfjPVtJ8O6DbwT6lePI0cc8/loAsRc5cg9FXHTmvqH9szxNHa+G9P8MxSjzbqX7TOoPIReEz7Ekn/gNeO/sxtu+OnhFu3l3X/pJJQB5RosE1vo01pdRpHNBrF1FIqtuAZVhVsHuMiu/8P/s7fFHWNGstXsLDQDaX0CXEDSaltYxuNy5HlnBwRxXFX8gE+qhf+hgvz/49GP6V+g3weOfhP4S/7Atp/wCiloA+QF/Zj+Lf/Pr4YH11Nv8A41XnPxs+H/ir4Zf2faeJotJMmpq5hFldGUqEKglsouPvDH0Nfpf+dfBX7e2sDUfjHZafuBTTrKKIAdNzHe3/AKGB+FAHn3j+6+yai7iISGW/dMbsYzu56V+iXwrG34aeGVznGlWwz/2zWvze+I0o/tAnPA1J8fm1fo/8KDu+GPhhvXSbY/8AkNaAOnooooA+Cf2o9au/+Fwa/Yy3kc0AvVKw7fnt9sCKcnHCsCpAz/Ca47wt4pufDN1pniDS3lW9tcrE8UwQqWiZWySrcFSR07192/EL4S+APHc73fiDw9A+oMu0X9uzQXIwMD94hBbA7NkV5fZ/sleBo7qeO813X7zTHcyx2xkjjdZCAMmVVBYAZwMDrk5oA+QrfUFupbyXyjCJdRklKmQudzhCxyeuTzXZ23xn8aaZpsGlW2rSQW1oggiU31yAqJ8oGBKABgdhXK+G30HSL/UNB1XSfMmt9TnCXFxPKRCqttCukZDZ+XOeT7V9Q/CS18JLo8Esnw78EeJLaNQr39hZwm5z3LiQEM/rlkJ9KAPny6+M/iucESa/D9DcyN/6FKa43xZ4qbWIpXvBpU1064En2WMy8nPDYLdSTnPev0d8JTfD2+n+y6Ppuj2d6gy1m1hHbzr/AMAKgke4yPeuQ/ac+EKfEbwLJB4e0vRIvEUU8MkV3PCscjxpnMXmhSwBB4B447UAfDeoavHAbid3t8mcqTLEkgBIbswODx1r9IPhIGX4W+FQwIYaPa5z/wBclr4te8+JHwz1X7V8QfA+qm3jJAvbJxDGuepWSINEeOzY969a8JftI6ddLELPX4bonGbPXIltpvos8f7tvxBNAH1BRXlug/G7wvdusOs297o0x/ikTzoT9HTJx7lRXomj6vpWs232nSdRtL6HjL28quB9cHj8aAL1FFFAHDfET4TeAfHoaXxD4ft3vsYW/t/3F0n/AG0TBP0bI9q8G8Ufs3eN/Ct6dX+Gfilrt4+UhnlFpdgf3RKv7uT6MFFfWVFAHwJ4l8ceJ9JvE0n4m+Gb7Tb5T+7u/s3lMxH8QX7j/wC9Ew+len/DD4seLlhA0vVYfElhEPniuHMskY9zxKn/AALcK+n9Z0nS9a0+TTtX0601CzkGHguYVkjb6qwIrxjxN+zD4CvNQXVPDN3q/hPUI23RPp1wSiH2VvmUeysBQB2fg74p+H/EN2mlX0E2k6hKdixXA3QyseNqyj5ST02sFJ7A1V8bfAn4W+LWlm1DwpaWt3IObrT82shPqdmFY/7wNZHhn4B6RY6zZ61r3i7xT4ivrS4S4Rbq8EcG9GDLmNByAQDgk9K9ioA+Yr79l7VdElM3gHx/NbxBsrZataiaL6Er8v8A45muj8G/Cj4kQeINO1TWfEHhXSBaSxvL/YtjK09wqkFkMjsoQMBgjBAB6V71RQB//9k=',
  plows: 'data:image/jpeg;base64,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',
  mowers: 'data:image/jpeg;base64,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',
  tiltRotators: 'data:image/jpeg;base64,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',
};

const IconLock = () => (
  <svg className={css.trustSvgIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const IconMapleLeaf = () => (
  <svg className={css.trustSvgIcon} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2L9.5 7.5L4 6.5L6.5 11L2 14h5l-1 4l3.5-2.5L12 22l2.5-6.5L18 18l-1-4h5l-4.5-3L20 6.5l-5.5 1L12 2z" />
  </svg>
);

const IconShield = () => (
  <svg className={css.trustSvgIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <polyline points="9 12 11 14 15 10" />
  </svg>
);

const IconChat = () => (
  <svg className={css.trustSvgIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);

const IconStar = () => (
  <svg className={css.starIcon} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const IconChevronRight = () => (
  <svg className={css.chevronIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

// ─── Hero Section ──────────────────────────────────────────────
const HeroSection = () => {
  const handleSearch = e => {
    e.preventDefault();
    const input = e.target.elements.keywords;
    if (input?.value) {
      window.location.href = `/s?keywords=${encodeURIComponent(input.value)}`;
    }
  };

  return (
    <section className={css.hero}>
      <div className={css.heroOverlay} />
      <div className={css.heroContent}>
        <p className={css.heroLabel}>CANADA'S MARKETPLACE</p>
        <h1 className={css.heroTitle}>Buy & Sell Used Equipment Attachments</h1>
        <p className={css.heroSubtitle}>
          Construction and farm attachments — direct from sellers across Canada.
        </p>
        <form className={css.heroSearchWrapper} onSubmit={handleSearch}>
          <div className={css.heroSearchInner}>
            <IconSearch />
            <input
              type="text"
              name="keywords"
              className={css.heroSearchInput}
              placeholder="Search for buckets, blades, grapples..."
            />
          </div>
          <button type="submit" className={css.heroSearchButton}>
            Search
          </button>
        </form>
        <div className={css.heroQuickLinks}>
          <span className={css.heroQuickLabel}>Popular:</span>
          <a href="/s?keywords=bucket" className={css.heroQuickLink}>Buckets</a>
          <a href="/s?keywords=grapple" className={css.heroQuickLink}>Grapples</a>
          <a href="/s?keywords=auger" className={css.heroQuickLink}>Augers</a>
          <a href="/s?keywords=plow" className={css.heroQuickLink}>Plows</a>
          <a href="/s?keywords=mower" className={css.heroQuickLink}>Mowers</a>
        </div>
      </div>
    </section>
  );
};

// ─── Quick Category Icons (separated by sector) ─────────────
const CONSTRUCTION_CATS = [
  { image: CAT_IMAGES.buckets, label: 'Buckets', search: 'pub_categoryLevel2=buckets' },
  { image: CAT_IMAGES.blades, label: 'Blades', search: 'pub_categoryLevel2=blades' },
  { image: CAT_IMAGES.augers, label: 'Augers', search: 'pub_categoryLevel2=augers' },
  { image: CAT_IMAGES.grapples, label: 'Grapples', search: 'pub_categoryLevel2=grapples' },
  { image: CAT_IMAGES.tiltRotators, label: 'Tilt Rotators', search: 'pub_categoryLevel2=tilt-rotators' },
];

const FARM_CATS = [
  { image: CAT_IMAGES.forks, label: 'Forks', search: 'pub_categoryLevel2=forks' },
  { image: CAT_IMAGES.loaderBuckets, label: 'Buckets', search: 'pub_categoryLevel2=buckets' },
  { image: CAT_IMAGES.plows, label: 'Plows', search: 'pub_categoryLevel2=plows' },
  { image: CAT_IMAGES.mowers, label: 'Mowers', search: 'pub_categoryLevel2=mowers' },
];

const QuickCategoryRow = () => (
  <section className={css.quickCatSection}>
    <div className={css.quickCatGroup}>
      <h3 className={css.quickCatGroupTitle}>Construction</h3>
      <div className={css.quickCatScroll}>
        {CONSTRUCTION_CATS.map(cat => (
          <a key={cat.label} href={`/s?${cat.search}`} className={css.quickCatItem}>
            <div className={css.quickCatCircle}>
              <img src={cat.image} alt={cat.label} className={css.quickCatPhoto} />
            </div>
            <span className={css.quickCatLabel}>{cat.label}</span>
          </a>
        ))}
      </div>
    </div>
    <div className={css.quickCatGroup}>
      <h3 className={css.quickCatGroupTitle}>Agriculture</h3>
      <div className={css.quickCatScroll}>
        {FARM_CATS.map(cat => (
          <a key={cat.label} href={`/s?${cat.search}`} className={css.quickCatItem}>
            <div className={css.quickCatCircle}>
              <img src={cat.image} alt={cat.label} className={css.quickCatPhoto} />
            </div>
            <span className={css.quickCatLabel}>{cat.label}</span>
          </a>
        ))}
      </div>
    </div>
  </section>
);

// ─── Category Cards ────────────────────────────────────────────
const CATEGORIES = [
  {
    title: 'Construction Attachments',
    count: 'Buckets, Blades, Augers, Grapples, Tilt Rotators & more',
    image: constructionCardImg,
    searchParam: 'pub_categoryLevel1=construction',
  },
  {
    title: 'Farm Attachments',
    count: 'Forks, Buckets, Plows, Mowers & more',
    image: agricultureCardImg,
    searchParam: 'pub_categoryLevel1=farm',
  },
];

const CategoriesSection = () => (
  <section className={css.categoriesSection}>
    <div className={css.sectionHeader}>
      <h2 className={css.sectionTitle}>Shop by Category</h2>
      <NamedLink name="SearchPage" className={css.seeAllLink}>
        See all <IconChevronRight />
      </NamedLink>
    </div>
    <div className={css.categoryGrid}>
      {CATEGORIES.map(cat => (
        <a key={cat.title} href={`/s?${cat.searchParam}`} className={css.categoryCard}>
          <img src={cat.image} alt={cat.title} className={css.categoryCardImage} />
          <div className={css.categoryCardOverlay}>
            <h3 className={css.categoryCardTitle}>{cat.title}</h3>
            <p className={css.categoryCardCount}>{cat.count}</p>
          </div>
        </a>
      ))}
    </div>
  </section>
);

// ─── Featured Listings (sample product cards) ─────────────────
const SAMPLE_LISTINGS = [
  {
    title: '36" Excavator Bucket — Cat 320',
    price: '$1,200',
    condition: 'Used — Good',
    image: 'https://images.unsplash.com/photo-1768053823555-b75cd4ead6c4?auto=format&fit=crop&w=400&q=80',
    location: 'Alberta',
  },
  {
    title: 'Hydraulic Auger Drive — Universal',
    price: '$2,800',
    condition: 'Used — Excellent',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=400&q=80',
    location: 'Ontario',
  },
  {
    title: '72" Root Grapple — Skid Steer',
    price: '$1,650',
    condition: 'Used — Good',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=400&q=80',
    location: 'Saskatchewan',
  },
  {
    title: '3-Point Hitch Plow — 3 Bottom',
    price: '$900',
    condition: 'Used — Fair',
    image: 'https://images.unsplash.com/photo-1559214337-2bffadf34b3a?auto=format&fit=crop&w=400&q=80',
    location: 'Manitoba',
  },
];

const FeaturedListings = () => (
  <section className={css.featuredSection}>
    <div className={css.sectionHeader}>
      <h2 className={css.sectionTitle}>Recently Added</h2>
      <NamedLink name="SearchPage" className={css.seeAllLink}>
        Browse all <IconChevronRight />
      </NamedLink>
    </div>
    <p className={css.sectionSubtitle}>New listings from sellers across Canada</p>
    <div className={css.listingsGrid}>
      {SAMPLE_LISTINGS.map((item, i) => (
        <NamedLink key={i} name="SearchPage" className={css.listingCard}>
          <div className={css.listingImageWrap}>
            <img src={item.image} alt={item.title} className={css.listingImage} />
            <span className={css.listingCondition}>{item.condition}</span>
          </div>
          <div className={css.listingInfo}>
            <h3 className={css.listingTitle}>{item.title}</h3>
            <p className={css.listingPrice}>{item.price}</p>
            <p className={css.listingLocation}>{item.location}</p>
          </div>
        </NamedLink>
      ))}
    </div>
    <div className={css.featuredCta}>
      <NamedLink name="NewListingPage" className={css.featuredCtaButton}>
        + List Your Attachment
      </NamedLink>
    </div>
  </section>
);

// ─── Trust Banner ─────────────────────────────────────────────
const TrustBanner = () => (
  <section className={css.trustBanner}>
    <div className={css.trustBannerInner}>
      <div className={css.trustBannerLeft}>
        <h2 className={css.trustBannerTitle}>Canada's Trusted Marketplace</h2>
        <p className={css.trustBannerSubtitle}>
          Buy and sell used construction & farm attachments with confidence
        </p>
      </div>
      <div className={css.trustStats}>
        <div className={css.trustStat}>
          <span className={css.trustStatNumber}>10+</span>
          <span className={css.trustStatLabel}>Provinces</span>
        </div>
        <div className={css.trustStatDivider} />
        <div className={css.trustStat}>
          <span className={css.trustStatNumber}>Secure</span>
          <span className={css.trustStatLabel}>Payments</span>
        </div>
      </div>
    </div>
  </section>
);

// ─── Trust Features Grid ──────────────────────────────────────
const TrustBar = () => (
  <section className={css.trustBar}>
    <div className={css.trustBarInner}>
      <div className={css.trustItem}>
        <IconLock />
        <p className={css.trustLabel}>Secure Payments</p>
        <p className={css.trustSublabel}>Stripe & Wire Transfers</p>
      </div>
      <div className={css.trustItem}>
        <IconMapleLeaf />
        <p className={css.trustLabel}>Canadian Marketplace</p>
        <p className={css.trustSublabel}>All provinces</p>
      </div>
      <div className={css.trustItem}>
        <IconShield />
        <p className={css.trustLabel}>Buyer Protection</p>
        <p className={css.trustSublabel}>Secure checkout</p>
      </div>
      <div className={css.trustItem}>
        <IconChat />
        <p className={css.trustLabel}>Direct Messaging</p>
        <p className={css.trustSublabel}>Talk to sellers</p>
      </div>
    </div>
  </section>
);

// ─── How It Works ──────────────────────────────────────────────
const STEPS = [
  {
    number: '1',
    title: 'Search & Find',
    description: 'Browse attachments by category or search by keyword. Filter by type and location.',
  },
  {
    number: '2',
    title: 'Connect & Agree',
    description: 'Message the seller directly to ask questions and settle on a price.',
  },
  {
    number: '3',
    title: 'Pay & Receive',
    description: 'Check out securely online. Arrange pickup or delivery to your site.',
  },
];

const HowItWorksSection = () => (
  <section className={css.howItWorksSection}>
    <div className={css.howItWorksInner}>
      <h2 className={css.sectionTitle}>How It Works</h2>
      <p className={css.sectionSubtitle}>Buy or sell in three simple steps</p>
      <div className={css.stepsGrid}>
        {STEPS.map(step => (
          <div key={step.number} className={css.stepCard}>
            <div className={css.stepNumber}>{step.number}</div>
            <h3 className={css.stepTitle}>{step.title}</h3>
            <p className={css.stepDescription}>{step.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ─── Testimonials ─────────────────────────────────────────────
const TESTIMONIALS = [
  {
    name: 'Mike T.',
    location: 'Alberta',
    text: 'Found a great deal on a 48" bucket for my Cat 308. Seller was easy to deal with and shipping was quick.',
    rating: 5,
  },
  {
    name: 'Sarah K.',
    location: 'Ontario',
    text: 'Listed my old plow attachments and had a buyer within a week. Simple process, fair commission.',
    rating: 5,
  },
  {
    name: 'Dave R.',
    location: 'Saskatchewan',
    text: 'Way better than trying to sell on Facebook Marketplace. Buyers here actually know what they are looking for.',
    rating: 5,
  },
];

const TestimonialsSection = () => (
  <section className={css.testimonialsSection}>
    <h2 className={css.sectionTitle}>What Our Users Say</h2>
    <div className={css.testimonialsGrid}>
      {TESTIMONIALS.map((t, i) => (
        <div key={i} className={css.testimonialCard}>
          <div className={css.testimonialStars}>
            {[...Array(t.rating)].map((_, j) => (
              <IconStar key={j} />
            ))}
          </div>
          <p className={css.testimonialText}>"{t.text}"</p>
          <div className={css.testimonialAuthor}>
            <div className={css.testimonialAvatar}>{t.name[0]}</div>
            <div>
              <p className={css.testimonialName}>{t.name}</p>
              <p className={css.testimonialLocation}>{t.location}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>
);

// ─── CTA Section ───────────────────────────────────────────────
const CTASection = () => (
  <section className={css.ctaSection}>
    <div className={css.ctaInner}>
      <h2 className={css.ctaTitle}>Ready to Buy or Sell?</h2>
      <p className={css.ctaSubtitle}>
        List your attachments and reach buyers across Canada.
      </p>
      <div className={css.ctaButtons}>
        <NamedLink name="SearchPage" className={css.ctaButtonPrimary}>
          Browse Listings
        </NamedLink>
        <NamedLink name="NewListingPage" className={css.ctaButtonSecondary}>
          List an Attachment
        </NamedLink>
      </div>
    </div>
  </section>
);

// ─── Main Landing Page ─────────────────────────────────────────
const CustomLandingPage = props => {
  const layoutAreas = `
    topbar
    main
    footer
  `;

  return (
    <LayoutComposer areas={layoutAreas}>
      {layoutProps => {
        const { Topbar, Main, Footer } = layoutProps;
        return (
          <>
            <Topbar as="header">
              <TopbarContainer currentPage="LandingPage" />
            </Topbar>
            <Main as="main" id="main-content">
              <HeroSection />
              <QuickCategoryRow />
              <CategoriesSection />
              <FeaturedListings />
              <TrustBanner />
              <TrustBar />
              <HowItWorksSection />
              <CTASection />
            </Main>
            <Footer>
              <FooterContainer />
            </Footer>
          </>
        );
      }}
    </LayoutComposer>
  );
};

export default CustomLandingPage;
