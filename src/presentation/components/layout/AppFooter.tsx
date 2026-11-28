export function AppFooter() {
  return (
    <footer className="mt-8 border-t border-line bg-white/70">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-1.5 px-4 py-6 text-center text-sm text-ink-soft sm:px-6">
        <p className="font-medium text-ink">
          Holanda Desenvolvimento de Software ME · CNPJ 50.509.731/0001-35
        </p>
        <p>
          Contato:{' '}
          <a
            href="mailto:holanda_rodrigues@hotmail.com"
            className="text-brand hover:underline"
          >
            holanda_rodrigues@hotmail.com
          </a>
        </p>
        <p className="text-xs">
          Copyright © Holanda Dev Software 2026. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
