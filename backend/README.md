# Backend - MelhorPlano Coding Challenge

## Como rodar

```bash
npm install
npm run dev
```

O servidor irá rodar por padrão na porta 3001.


# 1. Bug Fix – Paginação com múltiplos filtros

## Bug

Ao trocar de página a ordenação baseada no valor se invertia, nas páginas ímpares era do menor valor para o maior valor e nas páginas pares era do maior valor para o menor valor.

## Causa

O erro da ordenação era devido a uma validação em que páginas pares a ordenação com base no preço era invertida

```
    if (page % 2 === 0) {
      filteredPlansCache.sort((a, b) => b.price - a.price);
    } else {
      filteredPlansCache.sort((a, b) => a.price - b.price);
    }
```

## Correção

Para corrigir os resultados inconsistentes foi removido a validação de páginas pares e mantido apenas a ordenação de valor do menor para o maior 

```
    filteredPlansCache.sort((a, b) => a.price - b.price);
```