import type {Metadata} from 'next'
import Image from 'next/image'
import Link from 'next/link'
import type {CSSProperties, ReactNode} from 'react'
import {
  ABOUT,
  COFFEE_CLUB_STATS,
  COFFEE_CLUB_STORY,
  CONTACT_EMAIL,
  EVENTS,
  IMPACT,
  MEMBERS,
  MEMBER_FIELDS,
  OFFERINGS,
  PARTNERS,
  PERSONAL_STATS,
} from '@/content/media-kit'
import {hand, mono} from './fonts'
import {KitMotion} from './KitMotion'
import {StatShape} from './StatShape'
import './motion.css'

// Unlisted: not in the nav, and search engines are asked to stay away. Anyone with the
// link can still open it.
export const metadata: Metadata = {
  title: 'Media Kit — Spencer Heaphy',
  robots: {index: false, follow: false},
}

const SECTIONS = [
  {href: '#about', label: 'About'},
  {href: '#audience', label: 'Audience'},
  {href: '#coffee-club', label: 'Coffee Club'},
  {href: '#partner', label: 'Partner'},
  {href: '#contact', label: 'Contact'},
]

const SECTION_LINK =
  'relative inline-block pb-0.5 no-underline after:pointer-events-none after:absolute after:left-0 after:-bottom-px after:h-[1.5px] after:w-0 after:bg-current after:transition-[width] after:duration-300 after:ease-out hover:after:w-full motion-reduce:after:transition-none'

const POLAROIDS = [
  {n: 1, rest: -6, lift: 0, scatter: 10},
  {n: 2, rest: 6, lift: -24, scatter: -9},
  {n: 3, rest: 3, lift: 0, scatter: 12},
  {n: 4, rest: -6, lift: -24, scatter: -11},
]

const HAND = 'font-(family-name:--font-hand)'
const MONO = 'font-(family-name:--font-kit-mono)'
const SECTION = 'scroll-mt-(--nav-h) px-(--edge) py-20 md:py-28'
const INNER = 'mx-auto w-full max-w-6xl'
const BODY = 'max-w-[54ch] text-pretty text-base leading-[1.65] text-foreground/75'

function Eyebrow({children}: {children: ReactNode}) {
  return (
    <p className="mb-6 text-[12px] font-normal uppercase tracking-[0.16em] text-foreground/70">{children}</p>
  )
}

function SectionRule() {
  return (
    <div aria-hidden className="px-(--edge)">
      <div className={`${INNER} border-t border-foreground/20`} />
    </div>
  )
}

function Heading({children, center = false}: {children: ReactNode; center?: boolean}) {
  return (
    <h2
      className={`kit-title mb-8 flex flex-col gap-6 font-serif leading-[1.08] font-normal tracking-[-0.025em] after:h-px after:w-14 after:bg-current [&_em]:italic ${center ? 'items-center text-center md:items-start md:text-left' : 'items-start'}`}
    >
      <span>{children}</span>
    </h2>
  )
}

function Pending() {
  return (
    <span className="inline-block border border-dashed border-[#c4633a] px-2 py-1 text-[11px] uppercase tracking-[0.14em] text-[#a84e29]">
      To confirm
    </span>
  )
}

function Decoration({
  name,
  className = '',
  settle = false,
  rest = 0,
  style,
}: {
  name: 'star' | 'paperclip' | 'arrow'
  className?: string
  settle?: boolean
  rest?: number
  style?: CSSProperties
}) {
  const size = {star: [210, 200], paperclip: [160, 400], arrow: [495, 145]}[name]
  return (
    <span
      data-kit={settle ? '' : undefined}
      className={`pointer-events-none absolute h-auto ${settle ? 'kit-sticker' : ''} ${className}`}
      style={{...(settle ? ({'--rest': `${rest}deg`} as CSSProperties) : {}), ...style}}
    >
      <Image src={`/media-kit/${name}.webp`} alt="" width={size[0]} height={size[1]} className="h-auto w-full" />
    </span>
  )
}

export default function MediaKitPage() {
  return (
    <KitMotion
      className={`${hand.variable} ${mono.variable} w-full bg-[url(/media-kit/paper.jpg)] pt-(--nav-h) font-sans`}
    >
      {/* Hero */}
      <section className="px-(--edge) pt-10 pb-12 md:pt-16">
        <div className={`${INNER} grid items-center gap-12 md:grid-cols-[1.25fr_1fr]`}>
          <div>
            <div className="text-center md:text-left">
              <p className="mb-6 inline-block border-b border-current pb-3 text-xs font-normal uppercase tracking-[0.16em]">
                Media Kit · New York City
              </p>
              <h1 className="kit-cover font-serif font-medium uppercase tracking-[0.06em]">
                Spencer
                <br />
                Heaphy
              </h1>
            </div>
            <p className="kit-lede mt-8 text-base leading-[1.65] text-foreground/75">
              Director, creator and founder of Coffee Club, a club for the people building New
              York&apos;s creative economy.
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-[360px] rotate-2">
            <Image
              src="/bio-portrait.jpg"
              alt="Instant photo portrait of Spencer Heaphy"
              width={720}
              height={880}
              priority
              sizes="(min-width: 768px) 360px, 80vw"
              className="h-auto w-full shadow-xl"
            />
            <Decoration name="star" settle rest={-12} className="-top-7 -left-7 w-20" />
          </div>
        </div>
        <nav
          aria-label="Media kit sections"
          className={`${INNER} mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-foreground/20 py-4 text-xs uppercase tracking-[0.18em]`}
        >
          {SECTIONS.map((section) => (
            <a key={section.href} href={section.href} className={SECTION_LINK}>
              {section.label}
            </a>
          ))}
        </nav>
      </section>

      {/* About */}
      <section id="about" className={SECTION}>
        <div className={`${INNER} grid items-start gap-14 md:grid-cols-2`}>
          <div>
            <Eyebrow>01 / About</Eyebrow>
            <h2 className="kit-name mb-8 flex flex-col items-start gap-7 font-serif leading-none font-normal italic tracking-[-0.03em] after:h-px after:w-14 after:bg-current">
              Spencer
            </h2>
            <div className="space-y-5">
              {ABOUT.map((paragraph) => (
                <p key={paragraph} className={BODY}>
                  {paragraph}
                </p>
              ))}
            </div>
            <p className="mt-6">
              <Link href="/projects" className="text-xs uppercase tracking-[0.18em] underline underline-offset-4">
                See the work
              </Link>
            </p>
            <figure className="kit-quote relative mx-auto mt-12 max-w-sm bg-white bg-[repeating-linear-gradient(transparent_0_27px,#cddcf0_27px_28px)] px-8 py-9 text-center text-[#4a0f45] shadow-md md:mx-0">
              <blockquote className={`${HAND} text-lg leading-loose`}>Be curious, not judgmental</blockquote>
              <figcaption className={`${MONO} mt-4 text-sm`}>- Walt Whitman</figcaption>
              <Decoration name="paperclip" settle rest={-18} className="-top-10 -right-2 w-7" />
            </figure>
          </div>
          <div className="relative mx-auto w-full max-w-[440px]">
            <Image
              src="/media-kit/founder.jpg"
              alt="Spencer at a Coffee Club event"
              width={729}
              height={1100}
              sizes="(min-width: 768px) 440px, 90vw"
              className="aspect-[4/5] h-auto w-full object-cover object-bottom"
            />
            <p
              aria-hidden
              className={`${HAND} absolute z-10 leading-none text-white`}
              style={{top: '4%', left: '4%', fontSize: '1.15rem', transform: 'rotate(-6deg)'}}
            >
              Founder
            </p>
            <Decoration
              name="arrow"
              settle
              rest={46}
              style={{top: '16%', left: '10%', width: '34%'}}
            />
          </div>
        </div>
      </section>

      <SectionRule />

      {/* Audience */}
      <section id="audience" className={SECTION}>
        <div className={INNER}>
          <Eyebrow>02 / Audience</Eyebrow>
          <Heading>
            Spencer&apos;s <em>audience</em>
          </Heading>
          <dl className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {PERSONAL_STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse justify-end gap-4">
                <dt className="border-t-[3px] border-foreground pt-3 text-sm">{stat.label}</dt>
                <dd className="kit-stat font-serif leading-none font-medium">{stat.value ?? <Pending />}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Coffee Club story */}
      <section id="coffee-club" className="scroll-mt-(--nav-h) md:grid md:grid-cols-2">
        <div className="flex flex-col justify-center px-(--edge) py-20 md:py-28 lg:pl-[max(var(--edge),calc((100vw-72rem)/2))]">
          <Eyebrow>03 / Coffee Club</Eyebrow>
          <h2 className="kit-coffee mb-8 font-serif leading-none tracking-[-0.03em]">
            <span className="font-medium">Coffee,</span>
            <br />
            <span className="text-[0.78em] italic">Every Friday</span>
          </h2>
          <div className="space-y-5">
            {COFFEE_CLUB_STORY.map((paragraph) => (
              <p key={paragraph} className={BODY}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
        <div className="relative min-h-[420px] md:mt-20 md:mr-(--edge) md:mb-20 md:min-h-[640px]">
          <Image
            src="/media-kit/friday.jpg"
            alt="Members talking in a lamp-lit lounge on a Friday"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover object-[50%_55%]"
          />
        </div>
      </section>

      {/* Numbers */}
      <section className={SECTION}>
        <div className={INNER}>
          <Heading center>
            The room, <br />
            in <em className="italic">numbers</em>
          </Heading>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-7">
            {COFFEE_CLUB_STATS.map((stat, index) => (
              <StatShape key={stat.label} index={index} {...stat} />
            ))}
          </ul>
        </div>
      </section>

      <SectionRule />

      {/* What members do */}
      <section className={SECTION}>
        <div className={`${INNER} grid items-center gap-16 md:grid-cols-2`}>
          <div>
            <Heading>
              What members <em className="italic">do</em>
            </Heading>
            <ul className="space-y-6">
              {MEMBER_FIELDS.map((field, index) => (
                <li
                  key={field.label}
                  data-kit=""
                  className="kit-row"
                  style={{'--kit-d': index} as CSSProperties}
                >
                  <p className="mb-2 text-sm">{field.label}</p>
                  <div className="flex items-center gap-3">
                    {/* The longest bar fills 85% of the row, leaving room for its figure. */}
                    <span className="block h-5" style={{width: `${(field.percent / MEMBER_FIELDS[0].percent) * 85}%`}}>
                      <span className="kit-bar-fill block bg-black" />
                    </span>
                    <span className="kit-pct font-serif text-sm font-medium">{field.percent}%</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative mx-auto grid w-full max-w-[460px] grid-cols-2 gap-3">
            {POLAROIDS.map((photo) => (
              <div
                key={photo.n}
                className="kit-polaroid relative"
                style={
                  {
                    '--rest': `${photo.rest}deg`,
                    '--lift': `${photo.lift}px`,
                    '--scatter': `${photo.scatter}deg`,
                    '--kit-d': photo.n - 1,
                  } as CSSProperties
                }
              >
                <Image
                  src={`/media-kit/instant-${photo.n}.webp`}
                  alt="Instant photo from a Coffee Club morning at the High Line Hotel"
                  width={440}
                  height={700}
                  sizes="220px"
                  className="h-auto w-full"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionRule />

      {/* Members */}
      <section className={SECTION}>
        <div className={INNER}>
          <h2 className="kit-title mb-12 text-center font-serif leading-[1.08] font-normal tracking-[-0.025em] md:text-left">
            Community <em className="italic">highlights</em>
          </h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-7">
            {MEMBERS.map((member) => (
              <li key={member.name} className="kit-member relative text-center">
                <div className="bg-[#e6e6e6] p-[8%] pb-3 shadow-md">
                  <div className="relative aspect-square">
                    <Image
                      src={`/media-kit/${member.image}.jpg`}
                      alt={member.name}
                      fill
                      sizes="(min-width: 768px) 260px, 45vw"
                      className="object-cover object-[50%_30%]"
                    />
                  </div>
                  <p className="flex min-h-14 items-center justify-center pt-2 font-serif text-sm leading-snug md:text-base">
                    {member.name}
                  </p>
                </div>
                <p className="mt-4 text-xs md:text-sm">{member.roles}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-foreground/75">
            Plus designers, founders, filmmakers, actors and musicians, rotating every Friday.
          </p>
        </div>
      </section>

      <SectionRule />

      {/* Partner */}
      <section id="partner" className={SECTION}>
        <div className={INNER}>
          <Eyebrow>04 / Partner</Eyebrow>
          <Heading>
            Ways to <em className="italic">work together</em>
          </Heading>
          <div className="grid gap-8 md:grid-cols-2">
            {OFFERINGS.map((offering) => (
              <article key={offering.title} className="border border-foreground/20 bg-white/50 p-7 md:p-9">
                <h3 className="mb-4 font-serif text-2xl font-medium tracking-[-0.02em]">{offering.title}</h3>
                <p className={BODY}>{offering.text}</p>
                <dl className="mt-8 space-y-4">
                  {offering.details.map((detail) => (
                    <div key={detail.label} className="flex flex-wrap items-center justify-between gap-3 border-t border-foreground/15 pt-4 text-sm">
                      <dt>{detail.label}</dt>
                      <dd>{detail.value ?? <Pending />}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>

          <h3 className="kit-subhead mt-24 mb-10 text-center font-serif leading-tight tracking-[-0.02em] md:text-left">
            Three we&apos;d do again
          </h3>
          <ul className="grid gap-8 md:grid-cols-3">
            {EVENTS.map((event) => (
              <li key={event.title} className="kit-event relative">
                <div className="kit-card relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-xl p-6 text-white">
                  <Image
                    src={`/media-kit/${event.image}.jpg`}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 380px, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/45 via-45% to-transparent" />
                  <div className="relative">
                    <p className="mb-3 flex flex-wrap items-baseline gap-x-2">
                      <span className="font-serif text-4xl leading-none font-medium">{event.stat}</span>
                      <span className="text-sm">{event.unit}</span>
                    </p>
                    <h4 className="border-t border-white/70 pt-3 font-serif text-lg font-medium">{event.title}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-white/90">{event.text}</p>
                  </div>
                </div>
                <Decoration name="paperclip" className="kit-clip -top-6 right-5 w-7" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SectionRule />

      {/* Impact */}
      <section className={SECTION}>
        <div className={INNER}>
          <h2 className="kit-title mb-14 max-w-[20ch] font-serif leading-[1.12] font-normal tracking-[-0.025em]">
            What this means for you as a sponsor
          </h2>
          <dl className="grid gap-12 md:grid-cols-3">
            {IMPACT.map((item) => (
              <div key={item.label} className="flex flex-col-reverse justify-end gap-4">
                <dt className="text-sm before:mb-3 before:block before:h-[3px] before:w-14 before:bg-current">
                  {item.label}
                </dt>
                <dd className="kit-impact font-serif leading-none font-medium">{item.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-12 text-foreground/75">
            We strive for an inclusive space for creatives at little to no cost, to build
            relationships and let art flourish.
          </p>
        </div>
      </section>

      <SectionRule />

      {/* Brands */}
      <section className={SECTION}>
        <div className={`${INNER} relative`}>
          <Heading center>
            Partners <br />
            <em className="italic">&amp; friends</em>
          </Heading>
          <Decoration name="star" settle rest={12} className="top-0 right-[8%] w-16" />
          <ul className="flex flex-wrap items-center justify-center gap-x-24 gap-y-12 py-8">
            {PARTNERS.map((partner) => (
              <li key={partner.name}>
                <Image
                  src={`/media-kit/${partner.image}.webp`}
                  alt={partner.name}
                  width={partner.width}
                  height={partner.image === 'instax' ? 360 : 180}
                  sizes="260px"
                  className="h-auto w-[220px] md:w-[260px]"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SectionRule />

      {/* Contact */}
      <section
        id="contact"
        className="flex min-h-[560px] scroll-mt-(--nav-h) flex-col items-center justify-center bg-[#c4633a] bg-[url(/media-kit/envelope.jpg)] bg-cover bg-center px-(--edge) py-24 text-center text-white"
      >
        <h2 className="kit-closer -rotate-2 font-serif leading-[1.15] font-medium tracking-[-0.02em]">
          Come to
          <br />a Friday!
        </h2>
        <p className="mt-10 max-w-[36ch] text-pretty text-lg leading-relaxed">
          Pick a week, we&apos;ll save you a seat, and we can talk about what a partnership looks
          like after.
        </p>
        <a
          href={`mailto:${CONTACT_EMAIL}?subject=Media%20kit%20inquiry`}
          className="mt-8 break-all text-base underline underline-offset-4"
        >
          {CONTACT_EMAIL}
        </a>
      </section>
    </KitMotion>
  )
}
