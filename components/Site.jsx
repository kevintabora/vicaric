import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import d from "../content/site.json";
import { pages } from "../content/routes";
import { base, email, phone, images } from "../config/site";
import Form from "./Form";
function CTA({ to = "/contact", children, plain }) {
  return (
    <Link href={to} className={plain ? "link" : "btn"}>
      {children}
      {plain ? <ArrowUpRight size={19} /> : <ArrowRight size={20} />}
    </Link>
  );
}
function Photo({ name, hero }) {
  return (
    <div className="photo">
      <Image
        fill
        preload={hero}
        sizes="(max-width:900px) 100vw, 46vw"
        src={"/images/" + name + ".webp"}
        alt={images[name]}
      />
    </div>
  );
}
function Text({ s }) {
  return s.text?.map((x) => <p key={x}>{x}</p>);
}
function Intro({ s }) {
  return (
    <div>
      {s.label && <small>{s.label}</small>}
      <h2>{s.title}</h2>
      <Text s={s} />
    </div>
  );
}
function Rows({ items }) {
  return (
    <div>
      {items.map(([title, x]) => (
        <div className="row" key={title}>
          <h3>{title}</h3>
          <p>{x}</p>
        </div>
      ))}
    </div>
  );
}
function Split({ s, items, children }) {
  return (
    <section className="wrap split">
      <Intro s={s} />
      <div>
        {items && <Rows items={items} />}
        {children}
      </div>
    </section>
  );
}
function List({ items }) {
  return (
    <ul>
      {items.map((x) => (
        <li key={x}>{x}</li>
      ))}
    </ul>
  );
}
function Panels({ home }) {
  return (
    <section className="wrap">
      <Intro s={home ? d.home.work : d.services.intro} />
      <div className="panels">
        {d.practices.map((v, i) => {
          let s = home ? v.summary : v.overview;
          return (
            <div key={v.name}>
              <small>
                0{i + 1} / {v.name}
              </small>
              <h3>{s.title}</h3>
              <Text s={s} />
              <List items={home ? v.points : v.capabilities} />
              <CTA plain to={v.url}>
                Explore {v.name}
              </CTA>
            </div>
          );
        })}
      </div>
    </section>
  );
}
function Profile({ person: p, short }) {
  return (
    <div className="profile">
      <div className="portrait">
        {p.photo ? (
          <Image src={p.photo} alt={p.name} width={400} height={500} />
        ) : (
          p.name
            .split(" ")
            .map((s) => s[0])
            .join("")
        )}
      </div>
      <div>
        <h3>{p.name}</h3>
        {p.role}
        {!short && (
          <>
            <p>{p.bio}</p>
            {p.credentials && <List items={p.credentials} />}
          </>
        )}
      </div>
    </div>
  );
}
function Articles() {
  return d.articles.map((a) => (
    <Link key={a.url} className="article" href={a.url}>
      <small>{a.label}</small>
      <div>
        <h3>{a.title}</h3>
        <Text s={a} />
      </div>
      <ArrowUpRight />
    </Link>
  ));
}
function Home({ p }) {
  return (
    <>
      <div className="landing">
        <div className="hero">
          <small>{p.label}</small>
          <h1>
            {p.title}
            <br />
            {p.second}
          </h1>
          <Text s={p} />
          <div className="actions">
            <CTA to="/services">Explore our services</CTA>
            <CTA plain>Let’s talk</CTA>
          </div>
          <div className="caption">
            <i />
            {p.caption}
          </div>
        </div>
        <Photo name="atrium" hero />
      </div>
      <section className="wrap split reality">
        <Photo name="discussion" />
        <div>
          <Intro s={p.challenge} />
          <Rows items={p.issues} />
        </div>
      </section>
      <Panels home />
      <Split s={p.clients} items={p.industries} />
      <div className="tint">
        <Split s={p.difference} items={p.strengths}>
          <CTA plain to="/about">
            Get to know Vicaric
          </CTA>
        </Split>
      </div>
      <section className="wrap">
        <Intro s={p.process} />
        <div className="steps">
          <Rows items={p.steps} />
        </div>
      </section>
      <Split s={p.lead}>
        <Profile person={d.team[0]} short />
        <CTA plain to="/about#leadership">
          Meet our leadership
        </CTA>
      </Split>
      <section className="wrap">
        <Intro s={p.reading} />
        <Articles />
        <CTA plain to="/insights">
          Explore all insights
        </CTA>
      </section>
    </>
  );
}
function Reading({ p }) {
  return (
    <article className="wrap prose">
      <small>{p.url ? "Vicaric Insights" : "Draft for review"}</small>
      {p.body.map((x, i) =>
        typeof x === "string" ? (
          x.length < 35 ? (
            <h2 key={i}>{x}</h2>
          ) : (
            <p key={i}>{x}</p>
          )
        ) : x.heading ? (
          <h2 key={i}>{x.heading}</h2>
        ) : (
          <p key={i}>{x.paragraph}</p>
        ),
      )}
      <CTA to={d.practices.find((v) => p.cta?.includes(v.name))?.url}>
        {p.cta || "Contact Vicaric"}
      </CTA>
    </article>
  );
}
function Contact({ p }) {
  return (
    <>
      <section id="inquiry" className="wrap split">
        <Form email={email} />
        <aside>
          <h2>Other ways to connect</h2>
          <Rows items={p.channels} />
          <strong>Philippines</strong>
          <p>Serving Philippine and international organizations.</p>
          {email && <Link href={"mailto:" + email}>{email}</Link>}{" "}
          {phone && <Link href={"tel:" + phone}>{phone}</Link>}
        </aside>
      </section>
      <section className="wrap prose">
        <h2>Frequently asked questions</h2>
        {p.faq.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
    </>
  );
}
function Inside({ p, path }) {
  let service = p.name,
    photo = path === "/about" || service;
  return (
    <>
      <div className="tint">
        <section className={"wrap inner " + (photo ? "split" : "")}>
          <div>
            {p.url && (
              <div className="crumb">
                <Link href="/">Home</Link> /{" "}
                {service ? (
                  <Link href="/services">Services</Link>
                ) : (
                  <Link href="/insights">Insights</Link>
                )}{" "}
                / {p.name || "Article"}
              </div>
            )}
            {p.label && <small>{p.label}</small>}
            <h1>{p.title}</h1>
            <Text s={p} />
            {service && (
              <div className="actions">
                <CTA>{p.cta}</CTA>
                <Link href="#capabilities">Explore our capabilities ↓</Link>
              </div>
            )}
          </div>
          {photo && (
            <Photo hero name={p === d.practices[1] ? "atrium" : "discussion"} />
          )}
        </section>
      </div>
      {p.body ? (
        <Reading p={p} />
      ) : path === "/about" ? (
        <>
          <Split s={{ ...p.story, text: [] }}>
            <Text s={p.story} />
          </Split>
          <Split s={p.purpose} items={p.values} />
          <section className="wrap" id="leadership">
            <Intro s={p.lead} />
            {d.team
              .filter(
                (x) =>
                  x.published ||
                  (process.env.NODE_ENV === "development" &&
                    process.env.TEAM_PREVIEW === "true"),
              )
              .map((x) => (
                <Profile key={x.role} person={x} />
              ))}
          </section>
          <section className="wrap">
            <Intro s={p.network} />
          </section>
        </>
      ) : path === "/services" ? (
        <>
          <Panels />
          <Split s={p.models} items={p.options} />
        </>
      ) : service ? (
        <>
          <Split s={{ ...p.challenge, text: [] }}>
            <Text s={p.challenge} />
          </Split>
          <div id="capabilities">
            {p.groups.map(([title, items], i) => (
              <Split
                key={title}
                s={{
                  label: p.models
                    ? ["Commercial support", "Execution support"][i]
                    : "Next Well",
                  title,
                }}
                items={items}
              />
            ))}
          </div>
          <Split s={p.audience}>
            {p.models ? (
              <>
                <h3>Engagement models</h3>
                <Rows items={p.models} />
              </>
            ) : (
              <>
                <h3>{p.outcomes[0]}</h3>
                <List items={p.outcomes[1]} />
              </>
            )}
            <Text s={{ text: p.note }} />
          </Split>
        </>
      ) : p === d.contact ? (
        <Contact p={p} />
      ) : (
        <section className="wrap">
          <Articles />
        </section>
      )}
    </>
  );
}
export default function Site({ path }) {
  const p = pages[path],
    org = { "@type": "Organization", name: "Vicaric", url: base },
    schema = p.name
      ? {
          "@type": "Service",
          provider: org,
          name: p.name,
          description: p.text[0],
        }
      : p.url
        ? {
            "@type": "Article",
            headline: p.title,
            publisher: org,
            author: { "@type": "Organization", name: "Vicaric Insights" },
          }
        : org;
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            ...schema,
          }).replaceAll("<", "\\u003c"),
        }}
      />
      {path === "/" ? <Home p={p} /> : <Inside p={p} path={path} />}
      {p.close && (
        <div className="closing">
          <section className="wrap">
            <Intro s={p.close} />
            <CTA to={p === d.about ? "/services" : "/contact"}>
              {p.action ||
                (p === d.about
                  ? "Explore our services"
                  : p === d.services
                    ? "Discuss your requirements"
                    : "Start a conversation")}
            </CTA>
          </section>
        </div>
      )}
    </>
  );
}

import Link from "next/link";
