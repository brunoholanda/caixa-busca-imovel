# Caixa Busca Imóveis

Interface moderna em **React + Vite + TypeScript** para explorar imóveis da Caixa Econômica Federal, com filtros em tempo real, modal de detalhes e favoritos no `localStorage`.

## Por que este projeto

O portal oficial (`venda-imoveis.caixa.gov.br`) força um fluxo em etapas com recarregamentos constantes. Aqui os filtros ficam sempre visíveis e os resultados atualizam na hora.

## Funcionalidades

- Filtros alinhados ao portal: modalidade, estado, cidade, bairros, financiamento, tipo, quartos, vagas, área e faixa de valor
- Cards com preço, desconto, tipologias, fotos e localização
- Modal de detalhes com matrícula, proposta e mapa
- Favoritos persistidos no navegador
- **Carga automática pelo espelho remoto** (não precisa atualizar JSON no projeto)
- Botão **Atualizar dados** para forçar nova busca no espelho

## Arquitetura (SOLID)

```
src/
  domain/           # entidades e contratos
  application/      # regras de filtro/enriquecimento e use cases
  infrastructure/   # HTTP + localStorage/sessionStorage
  presentation/     # React (UI, hooks, context)
  shared/           # DI container e formatadores
```

## Como rodar

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run build
npm run preview
```

## Fonte dos dados

Ordem de carga:

1. **Espelho remoto** (prioridade): dataset público derivado das listas oficiais da Caixa  
   `https://raw.githubusercontent.com/Zalkya/caixa-imoveis/master/data/{UF}/imoveis.json`
2. **Cache do navegador** (`sessionStorage`, TTL 1h) para não baixar de novo a cada reload
3. **Arquivo local** opcional: `public/data/{UF}.json` (só se a rede falhar)

O portal da Caixa bloqueia scraping direto (CAPTCHA). Por isso usamos o espelho público atualizado periodicamente.

Fotos, matrícula e proposta apontam para URLs oficiais da Caixa.
