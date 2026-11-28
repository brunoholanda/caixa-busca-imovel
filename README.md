# Caixa Busca Imóveis

Interface moderna em **React + Vite + TypeScript** para explorar imóveis da Caixa Econômica Federal, com filtros em tempo real, modal de detalhes e favoritos no `localStorage`.

## Por que este projeto

O portal oficial (`venda-imoveis.caixa.gov.br`) força um fluxo em etapas com recarregamentos constantes. Aqui os filtros ficam sempre visíveis e os resultados atualizam na hora.

## Funcionalidades

- Filtros alinhados ao portal: modalidade, estado, cidade, bairros, financiamento, tipo, quartos, vagas, área e faixa de valor
- Cards com preço, desconto, tipologias e localização
- Modal de detalhes com link oficial da Caixa e mapa
- Favoritos persistidos no navegador
- Ordenação por preço, desconto e área
- Dados de `PB` embutidos; demais UFs via espelho público do dataset Caixa

## Arquitetura (SOLID)

```
src/
  domain/           # entidades e contratos
  application/      # regras de filtro/enriquecimento e use cases
  infrastructure/   # HTTP + localStorage
  presentation/     # React (UI, hooks, context)
  shared/           # DI container e formatadores
```

- **S**ingle Responsibility: filtro, favoritos e repositório separados
- **O**pen/Closed: novos filtros entram no `PropertyFilterService`
- **L**iskov: `HttpPropertyRepository` implementa `IPropertyRepository`
- **I**nterface Segregation: contratos enxutos (`IFavoriteStore`, `IPropertyRepository`)
- **D**ependency Inversion: UI depende de use cases/container, não de detalhes de storage/HTTP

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

1. Preferência local: `public/data/{UF}.json` (já incluso: `PB.json`)
2. Fallback remoto: dataset público derivado das listas oficiais da Caixa

Os campos `quartos`, `vagas` e `área útil` são extraídos da descrição textual quando disponíveis.
