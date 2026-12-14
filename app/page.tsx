import { Fragment, type CSSProperties } from "react";
import { CATEGORIES, BOARDS, HERO, TICKER, CONTACT_EMAIL, type Video } from "@/lib/data";
import Lightbox from "@/components/Lightbox";
import Nav from "@/components/Nav";
import Row from "@/components/Row";
import ContactForm from "@/components/ContactForm";
import CopyEmail from "@/components/CopyEmail";

const v = (o: Record<string, string>) => o as CSSProperties;
const PINS = ["var(--pink)", "var(--yel)", "var(--blue)", "#fff"];
const TAG_CLS = ["w", "k", "w"];
const ROPE = "M0,6 Q50,30 100,6";

function Rope({ d = ROPE, vb = "0 0 100 56" }: { d?: string; vb?: string }) {
  return (
    <svg className="rope" viewBox={vb} preserveAspectRatio="none" aria-hidden="true">
      <path d={d} fill="none" stroke="#0b0b1a" strokeWidth="4.5" vectorEffect="non-scaling-stroke" />
      <path d={d} fill="none" stroke="#e8c48a" strokeWidth="2" strokeDasharray="6 5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function Star({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 100 100" width="70" height="70" aria-hidden="true">
      <polygon points="50,4 62,38 98,38 69,59 80,94 50,72 20,94 31,59 2,38 38,38" fill={color} stroke="#0b0b1a" strokeWidth="5" />
    </svg>
  );
}

function VideoCard({ video, i }: { video: Video; i: number }) {
  return (
    <div className="card">
      <span className="pin" style={v({ "--c": PINS[i % 4] })} />
      <button className="frame" data-src={`/videos/${video.src}.mp4`} data-t={video.title} {...(video.wide ? { "data-w": "" } : {})}
        aria-label={`Play ${video.title}`}>
        <span className="screen" style={{ display: "block" }}>
          <img src={`/videos/${video.src}.jpg`} alt="" loading="lazy" />
          <span className="play" />
          {video.wide && <span className="ratio">16:9</span>}
        </span>
        <span className="cap">{video.title}<small>{video.brand}</small></span>
      </button>
      {i % 3 === 1 && <span className="tape" />}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Nav />

      <header className="hero" id="top">
        <div className="wrap">
          <div>
            <div className="pop burst"><div>UGC<small>THAT POPS!</small></div></div>
            <h1><span className="tag k">Scroll.</span><span className="tag p">Stop.</span><span className="tag w">Sell!</span></h1>
            <p className="lede">Real people, real reactions, real results. Hookhouse is a scrapbook of UGC ads made for brands, sorted by category. Tap any video to play it.</p>
            <a className="cta" href="#work">See the work ↓</a>
          </div>
          <div className="stack">
            <svg className="rope" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0,10 Q50,55 100,8" fill="none" stroke="#0b0b1a" strokeWidth="4" vectorEffect="non-scaling-stroke" />
              <path d="M0,10 Q50,55 100,8" fill="none" stroke="#e8c48a" strokeWidth="2" strokeDasharray="5 4" vectorEffect="non-scaling-stroke" />
            </svg>
            {HERO.map((h, i) => (
              <div className="card" key={h.src}>
                <span className="pin" style={v({ "--c": h.pin })} />
                <button className="frame" data-src={`/videos/${h.src}.mp4`} data-t={h.title} aria-label={`Play ${h.title}`}>
                  <span className="screen" style={{ display: "block" }}><img src={`/videos/${h.src}.jpg`} alt="" /><span className="play" /></span>
                  <span className="cap">{h.cap}</span>
                </button>
                {i === 1 && <span className="tape" />}
              </div>
            ))}
            <svg className="swirl" style={{ left: "-14%", bottom: "-6%", width: "62%" }} viewBox="0 0 200 120" aria-hidden="true">
              <path d="M10,90 C40,10 160,0 175,55 C188,100 120,112 100,80 C85,55 125,35 150,48" fill="none" stroke="#ff1f8e" strokeWidth="16" strokeLinecap="round" />
              <polygon points="140,30 172,48 140,64" fill="#ff1f8e" stroke="#0b0b1a" strokeWidth="4" />
            </svg>
            <svg className="smile" viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="46" fill="#ffd60a" stroke="#0b0b1a" strokeWidth="6" />
              <ellipse cx="35" cy="40" rx="6" ry="10" fill="#0b0b1a" /><ellipse cx="65" cy="40" rx="6" ry="10" fill="#0b0b1a" />
              <path d="M27 60 Q50 84 73 60" fill="none" stroke="#0b0b1a" strokeWidth="6" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </header>

      <div className="ticker" aria-hidden="true">
        <div className="tk">
          {[...TICKER, ...TICKER].map((w, i) => <Fragment key={i}><span>{w}</span><i>★</i></Fragment>)}
        </div>
      </div>

      <main id="work">
        {CATEGORIES.map((c, n) => (
          <section className="cat" id={c.id} key={c.id}>
            <span className="deco" style={{ top: 30, right: "4%" }}><Star color={n % 3 === 1 ? "var(--pink)" : "var(--yel)"} /></span>
            <div className="wrap">
              <div className="head">
                <h2 className={`tag ${TAG_CLS[n % 3]}`}>{c.name}</h2>
                <p className="note">{c.note}</p>
                <div className="count burst"><div><b>{c.videos.length}</b>ads</div></div>
              </div>
              <div className="punch">
                {c.punch.map((t, k) => <span key={t} className={`tag ${["p", "b", "y"][(n + k) % 3]}`}>{t}</span>)}
              </div>
              <Row label={c.name}>
                <Rope />
                {c.videos.map((video, i) => <VideoCard key={video.src} video={video} i={i} />)}
              </Row>
            </div>
          </section>
        ))}
      </main>

      <section className="creatives" id="creatives">
        <div className="wrap">
          <div className="head"><h2 className="tag k">Ad creatives</h2><p className="note">static ads &amp; product shots, grouped brand-wise</p></div>
          <div className="punch"><span className="tag p">Same brand.</span><span className="tag">Many moods!</span></div>
          <div>
            {BOARDS.map((b, n) => (
              <article className="board" key={b.brand} style={v({ "--bc": b.color })}>
                <div className="bhead">
                  <h3 className={`tag ${n % 2 ? "p" : "b"}`}>{b.brand}</h3>
                  <p className="note">{b.note}</p>
                  <span className="bcount">{b.imgs.length} creatives</span>
                </div>
                <div className="pics">
                  {b.imgs.map((im, i) => (
                    <figure className="pic" key={im} style={v({ "--t": `${[-3, 2, -1.5, 3.5, -2.5][i % 5]}deg` })}>
                      <button className="frame" data-img={`/creatives/${im}.webp`} data-t={b.brand} aria-label={`Open ${b.brand} creative ${i + 1}`}>
                        <img src={`/creatives/${im}.webp`} alt={`${b.brand} ad creative ${i + 1}`} loading="lazy" />
                      </button>
                      <span className="wtape" style={v({ "--wc": ["var(--pink)", "var(--yel)", "var(--blue)"][(i + n) % 3] })} />
                    </figure>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="wrap">
          <div>
            <h2>Let&apos;s make your brand pop!</h2>
            <p>Need UGC that actually stops the scroll? Send a brief and let&apos;s get your product in front of the right people.</p>
            <div className="slot">
              <span>Or email us</span>
              <a className="mail" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              <CopyEmail email={CONTACT_EMAIL} />
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
      <div className="checker" />
      <footer><p>Hookhouse · UGC ads that hook</p></footer>

      <Lightbox />
    </>
  );
}
