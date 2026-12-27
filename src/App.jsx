const projects = [
  {
    id: 1,
    title: 'Sistema de pagamentos',
    description: 'API de pagamentos com reembolso e gestão de status.',
    stack: 'Python, FastAPI, MySQL',
    github_url: 'https://github.com/MarioS136/payments_api',
  },
  {
    id: 2,
    title: 'repostcc',
    description: 'Sistema de Gestão de Trabalhos de Fim de Curso.',
    stack: 'Python, Django + Django Rest Framework, Vue + Vite, SQLite',
    github_url: 'https://github.com/MarioS136/repostcc',
  },
  {
    id: 3,
    title: 'api-bi',
    description: 'API para verificação de formato do BI.',
    stack: 'PHP, Laravel, JavaScript, React + Vite, Tailwind CSS',
    github_url: 'https://github.com/MarioS136/api-bi',
  },
]

function App() {
  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-100">

      {/* HEADER */}
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        <span className="text-xl font-bold tracking-tight">
          Mário <span className="text-emerald-400">.dev</span>
        </span>

        <nav className="flex gap-4 text-sm text-zinc-400">
          <a href="#projectos" className="hover:text-white">Projectos</a>
          <a href="#sobre" className="hover:text-white">Sobre</a>
          <a href="#contacto" className="hover:text-white">Contacto</a>
        </nav>
      </header>

      {/* HERO */}
      <section className="mx-auto max-w-5xl px-6 pb-16 pt-16 text-center">
        <p className="mb-4 text-sm font-medium uppercase tracking-widest text-emerald-400">
          Olá, eu sou o Mário
        </p>

        <h1 className="text-4xl font-bold leading-tight md:text-6xl">
          Backend Developer
          <br />
           construo APIs e sistemas
          <br />
          que resolvem problemas reais.
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-lg text-zinc-400">
          PHP / Laravel • Python / FastAPI / Django • MySQL
          <br />
          Focado em construir APIs limpas, validação de dados, sistemas de gestão, etc.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <a
            href="#projectos"
            className="rounded-full bg-emerald-500 px-6 py-3 font-semibold text-black hover:bg-emerald-400"
          >
            Ver Projectos
          </a>

          <a
            href="#contacto"
            className="rounded-full border border-zinc-700 px-6 py-3 hover:border-zinc-400"
          >
            Fale comigo
          </a>
        </div>
      </section>

      {/* PROJECTOS */}
      <section id="projectos" className="mx-auto max-w-5xl px-6 pb-20">
        <h2 className="mb-2 text-2xl font-bold">Projectos</h2>

        <p className="mb-8 text-zinc-400">
          Alguns projectos que já construí.
        </p>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.id}
              className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 transition hover:border-emerald-500/50"
            >
              <span className="rounded-full bg-zinc-800 px-3 py-1 text-xs text-emerald-400">
                {project.stack}
              </span>

              <h3 className="mt-4 text-xl font-bold">
                {project.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {project.description}
              </p>

              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-sm font-medium text-emerald-400 hover:text-emerald-300"
              >
                Ver no GitHub →
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* SOBRE */}
      <section id="sobre" className="mx-auto max-w-5xl px-6 pb-20">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8">
          <h2 className="mb-4 text-2xl font-bold">Sobre mim</h2>

          <p className="leading-relaxed text-zinc-400">
            Com foco em Backend, gosto de construir a parte que ninguém vê,
            mas que faz tudo funcionar: APIs, bases de dados, validações e
            regras de negócio. Já construí sistemas de gestão de Trabalhos
            de Fim de Curso, verificação de documentos e sistemas de pagamentos.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {[
              'PHP',
              'Laravel',
              'Python',
              'FastAPI',
              'Django',
              'MySQL',
              'REST API',
              'Git',
            ].map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-zinc-800 px-3 py-1 text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <footer
        id="contacto"
        className="border-t border-zinc-900 py-10 text-center"
      >
        <h2 className="text-xl font-bold">
          Vamos trabalhar juntos?
        </h2>

        <p className="mt-2 text-sm text-zinc-400">
          Manda mensagem no WhatsApp
        </p>

        <div className="mt-4 flex justify-center gap-4">
          <a
            href="https://wa.me/244930890708?s=t"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-zinc-800 px-5 py-2 text-sm"
          >
            WhatsApp
          </a>
        </div>

        <p className="mt-8 text-xs text-zinc-600">
          © 2026 Mário - Huambo, Angola
        </p>
      </footer>

    </div>
  )
}

export default App
