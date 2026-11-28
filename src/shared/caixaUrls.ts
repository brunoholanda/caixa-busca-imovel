const CAIXA_BASE = 'https://venda-imoveis.caixa.gov.br'
const CAIXA_SISTEMA = `${CAIXA_BASE}/sistema`

/** Índice da foto principal no padrão oficial F{id}{indice}.jpg */
export const CAIXA_MAIN_PHOTO_INDEX = 21

export function buildMatriculaUrl(uf: string, propertyId: string): string {
  return `${CAIXA_BASE}/editais/matricula/${uf.toUpperCase()}/${propertyId}.pdf`
}

export function buildPropertyDetailUrl(propertyId: string): string {
  return `${CAIXA_SISTEMA}/detalhe-imovel.asp?hdnimovel=${propertyId}`
}

/**
 * Abre a página oficial do imóvel (GET).
 * Só funciona para imóveis ainda disponíveis na Caixa.
 */
export function buildProposalUrl(propertyId: string): string {
  return buildPropertyDetailUrl(propertyId)
}

export function buildPhotoUrl(
  propertyId: string,
  photoIndex: number = CAIXA_MAIN_PHOTO_INDEX,
): string {
  return `${CAIXA_BASE}/fotos/F${propertyId}${photoIndex}.jpg`
}

/** Candidatos de galeria (fotos inexistentes são ocultadas no onError da UI). */
export function buildPhotoGalleryUrls(
  propertyId: string,
  fromIndex = CAIXA_MAIN_PHOTO_INDEX,
  count = 12,
): string[] {
  return Array.from({ length: count }, (_, i) =>
    buildPhotoUrl(propertyId, fromIndex + i),
  )
}

function appendHidden(
  form: HTMLFormElement,
  name: string,
  value: string,
): void {
  const input = document.createElement('input')
  input.type = 'hidden'
  input.name = name
  input.value = value
  form.appendChild(input)
}

/**
 * Replica o botão oficial “Fazer uma proposta”:
 * POST em /sistema/venda-online/index.asp com hdnimovel + hdnorigem=detalhe.
 */
export function openCaixaProposal(propertyId: string): void {
  const form = document.createElement('form')
  form.method = 'POST'
  form.action = `${CAIXA_SISTEMA}/venda-online/index.asp`
  form.target = '_blank'
  form.acceptCharset = 'UTF-8'
  form.style.display = 'none'

  appendHidden(form, 'hdnimovel', propertyId)
  appendHidden(form, 'hdnorigem', 'detalhe')
  appendHidden(form, 'hdn_estado', '')
  appendHidden(form, 'hdn_cidade', '')
  appendHidden(form, 'hdn_bairro', '')
  appendHidden(form, 'hdnQtdPag', '')
  appendHidden(form, 'hdnPagNum', '')

  document.body.appendChild(form)
  form.submit()
  form.remove()
}

/** Abre o detalhe oficial do imóvel em nova aba. */
export function openCaixaDetail(propertyId: string): void {
  const url = buildPropertyDetailUrl(propertyId)
  // Evitar features "noopener" no 3º argumento — em alguns browsers isso bloqueia a aba.
  const win = window.open(url, '_blank')
  if (win) {
    win.opener = null
  } else {
    // Fallback se o popup for bloqueado
    window.location.assign(url)
  }
}

/** Garante link oficial válido no formato esperado pela Caixa. */
export function resolveCaixaDetailUrl(
  propertyId: string,
  linkFromData?: string,
): string {
  if (linkFromData?.includes('detalhe-imovel.asp') && linkFromData.includes(propertyId)) {
    return linkFromData
  }
  return buildPropertyDetailUrl(propertyId)
}
