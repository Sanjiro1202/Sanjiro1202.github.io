import photo from './assets/santiago-otalora.webp'
import { about, availability, cases, links, profile, skills } from './content.js'

const isExternal = (href) => href.startsWith('https://')

function Link({ href, children, className = '' }) {
  const external = isExternal(href)
  return (
    <a
      href={href}
      className={`link ${className}`}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
    >
      {children}
      {external && <span className="sr-only"> (se abre en otra pestaña)</span>}
    </a>
  )
}

function Fact({ label, children }) {
  return (
    <div className="border-t border-line py-2.5">
      <dt className="label">{label}</dt>
      <dd className="mt-0.5 font-mono text-sm">{children}</dd>
    </div>
  )
}

function Header() {
  return (
    <header className="shell pt-6 sm:pt-10">
      <nav aria-label="Secciones" className="flex flex-wrap gap-x-6 gap-y-1 font-mono text-sm">
        <a className="navlink" href="#casos">Casos</a>
        <a className="navlink" href="#sobre-mi">Sobre mí</a>
        <a className="navlink" href="#contacto">Contacto</a>
      </nav>

      <div className="pt-14 pb-12 sm:pt-24 sm:pb-16">
        <h1 className="max-w-[14ch] text-[clamp(2.6rem,8.5vw,6rem)] leading-[0.98] font-semibold tracking-[-0.035em] text-balance">
          {profile.name}
        </h1>
        <p className="mt-8 max-w-[56ch] text-lg leading-relaxed sm:text-xl">{profile.intro}</p>
      </div>

      {/* Rótulo: mismo papel que el cajetín de un plano técnico */}
      <dl className="grid border border-ink bg-sheet md:grid-cols-[2fr_1fr]">
        <div className="p-4 sm:p-5">
          <dt className="label">Rol</dt>
          <dd className="mt-1 font-mono text-sm sm:text-base">
            {profile.role}
            <span className="block text-muted">{profile.stack}</span>
          </dd>
        </div>
        <div className="border-t border-ink p-4 sm:p-5 md:border-t-0 md:border-l">
          <dt className="label">Ubicación</dt>
          <dd className="mt-1 font-mono text-sm sm:text-base">{profile.location}</dd>
        </div>
        <div className="grid border-t border-ink sm:grid-cols-3 md:col-span-2">
          {links.map(({ label, text, href }, i) => (
            <div
              key={label}
              className={`p-4 sm:p-5 ${i > 0 ? 'border-t border-line sm:border-t-0 sm:border-l' : ''}`}
            >
              <dt className="label">{label}</dt>
              <dd className="mt-1 font-mono text-sm wrap-anywhere">
                <Link href={href}>{text}</Link>
              </dd>
            </div>
          ))}
        </div>
      </dl>
    </header>
  )
}

function Case({ item }) {
  const { id, number, title, summary, facts, confidential, work, workLabel, learned, figure, gallery, stack, link } = item
  return (
    <article aria-labelledby={id} className="folder">
      <p className="folder-tab">Caso {number}</p>
      <div className="folder-body grid gap-x-12 gap-y-8 p-5 sm:p-8 lg:grid-cols-[15rem_1fr] lg:p-10">
        <div className="lg:col-start-2">
          {confidential && <p className="stamp">Confidencial · Sin demo</p>}
          <h3 id={id} className="max-w-[24ch] text-2xl leading-tight font-semibold tracking-[-0.015em] text-balance sm:text-[2rem]">
            {title}
          </h3>
          <p className="mt-4 max-w-[60ch] text-lg leading-relaxed">{summary}</p>

          {work && (
            <>
              <h4 className="mt-8 font-semibold">{workLabel}</h4>
              <ul className="mt-2 max-w-[60ch] list-disc space-y-1.5 pl-5 leading-relaxed marker:text-accent">
                {work.map((line) => <li key={line}>{line}</li>)}
              </ul>
            </>
          )}

          {learned && (
            <>
              <h4 className="mt-8 font-semibold">Qué aprendí</h4>
              <p className="mt-2 max-w-[60ch] leading-relaxed">{learned}</p>
            </>
          )}

          {figure && (
            <figure className="mt-8 max-w-[60ch]">
              <img
                src={figure.src}
                alt={figure.alt}
                width={figure.width}
                height={figure.height}
                loading="lazy"
                decoding="async"
                className="h-auto w-full border border-ink bg-sheet p-1.5"
              />
              <figcaption className="label mt-2">{figure.caption}</figcaption>
            </figure>
          )}

          {gallery && (
            <figure className="mt-6 max-w-[60ch]">
              <ul className="grid gap-4 sm:grid-cols-2">
                {gallery.items.map(({ src, width, height, label, alt }) => (
                  <li key={label}>
                    <a href={src} target="_blank" rel="noopener noreferrer" className="group block">
                      {/* La miniatura recorta el pie de página; el enlace abre la captura completa */}
                      <img
                        src={src}
                        alt={alt}
                        width={width}
                        height={height}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[8/5] h-auto w-full border border-ink bg-sheet object-cover object-top p-1"
                      />
                      <span className="mt-1.5 block font-mono text-sm underline decoration-1 underline-offset-4 group-hover:decoration-2">
                        {label}
                      </span>
                      <span className="sr-only"> (se abre en otra pestaña)</span>
                    </a>
                  </li>
                ))}
              </ul>
              <figcaption className="label mt-3">{gallery.caption}</figcaption>
            </figure>
          )}

          <h4 className="mt-8 font-semibold">Tecnologías</h4>
          <p className="mt-2 max-w-[62ch] font-mono text-sm leading-relaxed">{stack.join(', ')}</p>

          {link && (
            <p className="mt-8 font-mono text-sm">
              <Link href={link.href}>{link.text}</Link>
            </p>
          )}
        </div>

        <dl className="self-start border-b border-line lg:col-start-1 lg:row-start-1">
          {confidential && (
            <Fact label="Cliente">
              <span className="redacted" aria-hidden="true" />
              <span className="sr-only">Reservado por confidencialidad</span>
            </Fact>
          )}
          {facts.map(([label, value]) => <Fact key={label} label={label}>{value}</Fact>)}
        </dl>
      </div>
    </article>
  )
}

function Cases() {
  return (
    <section id="casos" aria-labelledby="casos-titulo" className="shell pt-24 sm:pt-32">
      <h2 id="casos-titulo" className="section-title">Casos</h2>
      <p className="mt-4 max-w-[60ch] text-lg leading-relaxed">
        Los casos marcados como confidenciales no tienen demo ni código público. El código y los
        datos son de los clientes, así que solo cuento mi rol, las tecnologías y lo que aprendí.
      </p>
      <div className="mt-12 space-y-12 sm:space-y-16">
        {cases.map((item) => <Case key={item.id} item={item} />)}
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="sobre-mi" aria-labelledby="sobre-mi-titulo" className="shell pt-24 sm:pt-32">
      <div className="grid gap-x-10 gap-y-10 sm:grid-cols-[11rem_1fr] lg:grid-cols-[13rem_1fr_1fr] lg:gap-x-12">
        <div>
          <h2 id="sobre-mi-titulo" className="section-title">Sobre mí</h2>
          {about.map((text) => (
            <p key={text} className="mt-4 max-w-[56ch] text-lg leading-relaxed">{text}</p>
          ))}
          <p className="mt-6 max-w-[56ch] border-t border-line pt-3 font-mono text-sm leading-relaxed">
            {availability}
          </p>
        </div>
        <img
          src={photo}
          alt="Foto de Santiago Otalora Leguizamo"
          width="640"
          height="800"
          loading="lazy"
          decoding="async"
          className="h-auto w-44 self-start border border-ink bg-sheet p-1.5 grayscale sm:order-first sm:w-full"
        />
        <div className="sm:col-span-2 lg:col-span-1">
          <h2 className="section-title">Habilidades</h2>
          <dl className="mt-4 border-b border-line">
            {skills.map(([label, value]) => <Fact key={label} label={label}>{value}</Fact>)}
          </dl>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [email, ...others] = links
  return (
    <footer id="contacto" className="mt-20 bg-ink text-sheet sm:mt-24">
      <div className="shell py-8 sm:py-10">
        <h2 className="font-mono text-sm">Contacto</h2>
        <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-4">
          <p className="text-[clamp(1.25rem,3.4vw,2.125rem)] leading-tight font-semibold tracking-[-0.02em] wrap-anywhere">
            <Link href={email.href}>{email.text}</Link>
          </p>
          <ul className="flex flex-wrap gap-x-8 gap-y-3 font-mono text-sm">
            {others.map(({ label, href }) => (
              <li key={label}><Link href={href}>{label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <a href="#casos" className="skip">Saltar a los casos</a>
      <Header />
      <main>
        <Cases />
        <About />
      </main>
      <Contact />
    </>
  )
}
