# Dados locais (opcional)

Este projeto **carrega os imóveis pelo espelho remoto** por padrão:

`https://raw.githubusercontent.com/Zalkya/caixa-imoveis/master/data/{UF}/imoveis.json`

Arquivos `public/data/{UF}.json` são apenas **fallback offline**, se a rede falhar.
Não é necessário versionar listas grandes aqui.
