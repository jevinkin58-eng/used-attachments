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
  blades: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/2wBDAQMEBAUEBQkFBQkUDQsNFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBT/wAARCABQAFADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD9U6KKKACiiigAor4i/wCClHhSfXJPAmpz+Fda8SaFpel+I3vJdJtJZUsZntIhazzOhAjjSZUkYscFYn4YAqed/YN8GW1h8ZNI1/QPh/4m8KaFN8OIbfUNU1mynjtdS1Q3Fu8s9vK7OrRyIFZApUEKSEAoA+/6KKKACiiigAoorxD9pP8Aao0T9nuDStNi02bxd441mWOPTPC+nyFbidWfZ5jEK5RScqmFZnf5VBAdkAPZtS1K00bTrq/v7qGxsLWJ57i6uZBHFDGoLM7sSAqgAkk8ACvm/wAef8FFfgp4J86O21y98V3kN0bWW20GyaTGN2ZFll8uJ48rgMjtncpXK5I+bviX8MfiD4/8SeH9V+N2n+IPHPji6ldtD+F3heH7NY21obuMSSXGpIrwRRDISTazTBZLQyTKDlPZvg9/wTy8N6VrUHiH4jad4f1K6t4kjsvDGgQzrpVmyTNJ5kkszme9ZuCfPJUB3jw6LGEAOE+MH7ZfxD+Nfw81rSPhh8EvE1/4W1+1m08eIr3Tbi58+3kheGcRx26lEkWQsA3myD92crk4XF+Af7U3xt+CHg2LRviD8IPFuveE9IigSLVF0eaxl0rT4Ywkgb9wElVI0DAuyHIbdIQQU/RDTdNtNG061sLC1hsbC1iSC3tbaMRxQxqAqoigAKoAAAHAAqzQB8q+Ef8Agpd8FPEn2v8AtG+1rwp5Ozy/7X0xpPtGd2dn2YzY24Gd237wxnnH0z4e8R6T4t0e31bQ9Usta0q43eTfafcJPBLtYq210JU4ZWBweCCO1fP/AMfP2GPA/wAZtRl17S/J8GeLJIp4pdQs9OguLa7MxPmSXFswAklw8u2ZWSRXdXLMY02/N/g39k74q+B/EOua54B0u9+GXxG0e1nZUsbiK98N65bs6xxRW0tzK8scjiKWQxXKygMsLs1vujCgH6Q0V87/ALPf7WX/AAsnxfqfw58eaD/wgfxS0nCTaRLLuhv9sYaSS3Y/i4jy+Yyrq8i72X6IoAralJdxaddPYQQ3N+sTm3guZjDFJJg7VeQI5RScAsFYgc7T0r5m/ZT/AGctb0XxR4k+LfxX0yE/FXXb+eSGL7WLqPSbVhtEcXzOEYjcgxI+2ERoCuZFP1FRQAV87/t7f8TT9nLUvC9t+913xVqmmaLo9p0+1Xj3kUixbz8qZSKQ7nKr8uM5Iz9EV87/ALZH/NDv+ypaH/7XoA+iKKKKAPnf4Xf8U5+2h8b9O1H/AEe88SaXoetaXH977RZ28L2s0uVyE2zEJtYhj1AK819EV87/APOQv/ulv/uWr6IoA+d/2xf2aP8AhdvhCPX/AAvB9j+KXh7ZcaFqlvc/ZJn2SBzA0oH+80ZJXZJg70VpM+zfDu+8Tal4G0O68ZabZaP4pltUfUbHT5zNBDMR8yqx/UAsFJKh5AA7dFRQAV538XP2g/AHwJ/sn/hOdf8A7D/tXzfsf+h3Fx5vlbPM/wBVG+3HmJ1xnPGcGvRK53xd8OPCfxA+yf8ACUeF9F8SfZN/2f8AtfT4bryd+3fs8xTt3bVzjrtHoKAPGf8Ah4L8Af8Aoff/ACjah/8AGK8Z+NH7Ynwh+IHxe+DOzxd9v8C6Jql3rWs/8S28j8m8ht/+JdL/AKkSttlZ/lTKnPzgjFfVX/DOPwm/6Jf4M/8ACftP/jdH/DOPwm/6Jf4M/wDCftP/AI3QB53/AMPBfgD/AND7/wCUbUP/AIxR/wAPBfgD/wBD7/5RtQ/+MV6J/wAM4/Cb/ol/gz/wn7T/AON0f8M4/Cb/AKJf4M/8J+0/+N0AfKvjb9sT4Q/8NQ/DXxz4e8Xf8S7+y9T0XxTf/wBm3n/HntWazi8t4c/8fO5t0S7uzHbxXs3/AA8F+AP/AEPv/lG1D/4xXon/AAzj8Jv+iX+DP/CftP8A43R/wzj8Jv8Aol/gz/wn7T/43QBnfCr9qP4YfG3xDcaH4K8Tf21qtvatey2/2C6g2wq6IW3SxKp+aRBgHPPTg16rXKeFPhP4H8CajJf+GvBvh/w9fyRGB7rStLgtZWjJDFC0aAlSVU46ZUeldXQAUUUUAFFFFABRRRQAUUUUAFFFFAH/2Q==',
  augers: 'data:image/jpeg;base64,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',
  grapples: 'data:image/jpeg;base64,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',
  forks: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/2wBDAQMEBAUEBQkFBQkUDQsNFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBT/wAARCABQAFADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD9U6KKKACivO/2g/i5/wAKJ+EOv+Of7J/tz+yvs/8AoH2n7P5vm3EcP+s2Ptx5m77pzjHGc187/tB/8FBfAH/Codf/AOFXePf+K6/0f+zv+JNcf8/Efm/8fEHlf6rzPvfhzigD7Mor85tK+Mv7R/g3xl8Bbnxf8QtM1Tw58R7+xkis7HT7XzRaySWpkjmP2VNjFLlR8jHBDYIwCf0ZoAKKKKACiiigAooooA4z4xfCrSfjb8ONX8Fa5cXtppWp+T502nuiTr5cySrtLqyj5o1Byp4J6da8q/4KC/8AJoXj3/tw/wDThbV9EV87/wDBQX/k0Lx7/wBuH/pwtqAPnf4r/wDNhP8A3Df/AHE1+iFfnf8AFf8A5sJ/7hv/ALia/RCgAooooAKKKKACiiigAr53/wCCgv8AyaF49/7cP/ThbV9EV87/APBQX/k0Lx7/ANuH/pwtqAPnf4r/APNhP/cN/wDcTX6IV+d/xX/5sJ/7hv8A7ia/RCgAooooAKKKKACiivmaw/4KAfDDTPEPjDQ/Guo/8Ihqug6/eaPFb+RdXv2uGB9gud0UG1N7Bx5ZJI29TkUAfTNfO/8AwUF/5NC8e/8Abh/6cLaj/h4L8Af+h9/8o2of/GK8Z/bE/bE+EPxU/Zy8XeF/C/i7+1Ndv/sf2a0/s28h37LyCR/nkhVRhEY8kdMdcUAeIH9oDw98YPGX7I/hrRrPU7a/8F3+madqEl9FGkUsnmWEeYSsjFlzbvywU4K8dcfq7X5vfHrxDp/hLw9+w7rmrXH2TStMtbK9u7jYz+VDGmlu7bVBY4VScAEnHANfTP8Aw8F+AP8A0Pv/AJRtQ/8AjFAH0RRXzv8A8PBfgD/0Pv8A5RtQ/wDjFaPwq/a+8IfG34yXHgvwUf7a0q30BtYl13E0G2ZbhIjbeRLErH5ZEfzA2OcY4JoA93ooooAK/O/9oX/gm94z+I/xo8V+KfCGo+GdL0LWLoXqW2oXt154mdFa4ZgIXA3TGVgAxADAAAcD9EKKAPyr/wCHVPxZ/wChh8Gf+Bt3/wDItH/Dqn4s/wDQw+DP/A27/wDkWv1UooA+Xf2uf2Pm+Nfws8E+GvBCaZpN/wCFZUtrCTVbu4WKDT/I8t4QVWQuxMVty4JxGfmGTu+Tf+HVPxZ/6GHwZ/4G3f8A8i1+qlFAH5V/8Oqfiz/0MPgz/wADbv8A+Ra9/wD2Kf2KfHH7OHxT1XxL4l1Xw/fWF1osunJHpVxPJKJGngkBIkhQbcRNznOSOPT7VooAKKKKAP/Z',
  plows: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/2wBDAQMEBAUEBQkFBQkUDQsNFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBT/wAARCABQAFADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD9U6KKKACiiigAooooAKKKKACiiigAr4R+J3xT/aR0f9rPxfovwu0q98UeFobq3AsNQsRJpaTHS7d3ja6bZ5ONwkCCZAXYHBMhDfd1FAHxn/wtD9tf/okPgz/wLi/+WNc74N/aS/a3+IH9uf2B8MPBl/8A2Jqk+i6h+9Efk3kO3zYvnvxu27l+Zcqc8E19M/tTfE/UPg3+z/4z8W6Sm7VbK1SK0fKjyZppUgSbDKyt5bSh9pBDbNpxnI+Zv+CcfiHxN4QmsPh9rVxe3Wla54WPjLTba9Qxf2Wv9oS2zRxqwLPHOvlXAbKqNxKqfMZyAdF/wtD9tf8A6JD4M/8AAuL/AOWNc78Pv2kv2t/ip4QsPFHhf4YeDNU0K/8AM+zXfmiHfskaN/kkv1YYdGHIHTPTFeq/8FEPifqHw0/Zs1OLTUxc+JbpPD73GV/cwyxyvMdrKwbdHE8XYjzdwIKjOd+wZ4h8TaXoXiP4Y+Kbi9vrzwha6NdQTaghintYb+xW4Fg0bDcPs7iRAWYnBChUVFUAHGeI/jj+2P4S8PaprmrfCjwZaaVplrLe3dx9oR/KhjQu7bV1AscKpOACTjgGjw58cf2x/Fvh7S9c0n4UeDLvStTtYr20uPtCJ5sMiB0ba2oBhlWBwQCM8gVY/wCCn3j3W7H4f+Efh5odlNdzeM79llW2QSyzrbvCY7ZI9hYs800LAoQ2YtuGDkV7N+yR4y1vxH8P9f0HxFqU2u6v4K8Sah4Ul1y5I83U1tnXy53X+FtkiKQWdiU3M7FjQB3nwd1TxtrXw40i8+Iuj2Wg+MpfO+36fp7h4IsTOI9pEkg5jEbH5zyx6dB2dFFABRRRQB5D+11f6Jpv7MvxJl8QLC9g2izwxi4gMy/anGy1IUA4YXDQlWx8rYbI25HO/spfs8ap8JNFg17xjrU2v+NLzRdP0sJcwRKuiWUEKhdPgKFsqrk73VgsrIjld2Wav+3d/wATr4Ex+CoPk1Xxvr+l+HdOmk4giuJLpJVaYjLLHtgcEqrHJX5epFb4U/tC+IdJ+POt/Bb4oJDJ4oeWW/8AD2u6bZSQWmqWTK0wj2NnY0aB1DbmU+S6M7SJvlAD/goBptp4i/Z5m8Oi1hvPEeva1pumeHoJYwWfUJLhcKkjDbExhWcb2KjaWUt82D6J8DfgzL8JNO1251fxDN4z8X+Ib9tQ1jxHd2qQS3LABIolRc7Io0ACR7iqln27VYKPO/2t47vxX42+BfgfRp4bLxHe+Lh4htLy/hMtpFHpsDyy+YqursxEqbUBUNggvHw1Wf2Yv2idW8b+IfEPwt+INr9j+KXhLet7PBA6Wuq26OqC8iyq7N2+NtpVQwlR0G1ikYBi/tsaBL411/4J+GvD1xDp/wAQLnxcl9pWotaJNLZWttE0t3OpkwjLGfs8hiLDzDGoAbHHs3wT+E1p8F/h/aeHYb+bWr8yy3up61doBc6neyuXmuJSMlmJOAWLMEVFLNtyfEf2iLHxN4//AGofh94f8A6lZaF4y8LeFta8QJqOrwGW1VbtVsoQirkmQSKSdy7VBDYlwY27v9lf9pOL9oTwvqUWpaVN4e8ceHZVsvEGjywvGsE5LgOm/kKxjkHlsd6MjK2QFdwD2+iiigAooooA+d/2mv8Aiqvi9+z74G/49ftnimTxL9v+/s/su3abyfL4z5vm7d+75NudrZwPO/20v+JL+07+zFq2n/6Bqtzr7WM99bfu55bc3NmphZ1wzR7Z5xsJxiWQY+Zs/ZlfHfg/wx4h/ab/AGsovihf2U2n/C/wHLNpmhWWt2MkUuoXqB45plt5W/dslxlvNKqwNvAmzzI3MYB3njb/AIrH9uT4a6P/AMen/CG+FtT8S+d9/wC2fa3Wx8nbx5ezb5m/Lbs7do+9Xnfjz/iR/wDBUL4cf2d/xL/7Z8LS/wBpfZf3X27bFf7fO248zH2eDG7OPJj/ALi4+w9Sv4tK066vZlmeG2ieZ1toHnlKqCSEjjDO7YHCqCxPABJxXyb+zF4J8TfFz45eIf2h/Flp9g0XUrV7DwfpWowE3UNiWUR3SqzuLfdGrcIf3huJ3G1GUyAHZ+Cf+Kx/bk+JWsf8en/CG+FtM8NeT9/7Z9rdr7zt3Hl7Nvl7MNuzu3D7ted/Bz/iS/8ABSr4z6Tp/wDoGlXOgQ309jbfu4JbgpYMZmRcK0m6ec7yM5lkOfmbP1V8RPHWn/DLwNrnivVYL2507SLV7ueLT7ZridlUZIVF/ViQqjLMyqGYfP8A+xj8HvGOj6j4z+K/xKght/GnjqWO4SwkiY3Ol2oLMIS8jM8asDEBBn5EghDHcNqAH1FRRRQAUUUUAFFFFABRRRQAUUUUAFFFFAH/2Q==',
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
        <p className={css.trustSublabel}>Powered by Stripe</p>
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
