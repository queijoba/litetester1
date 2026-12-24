# Modelo estável PJLite — 1.4.9v Alpha

Baseline congelado em 24/12/2026, a partir da produção verificada na Vercel.

- Revisão da fonte estável: `8bcd803d8e533ecd350011ed4202142db8219b6d`.
- Repositório de produção: `queijoba/PJLite-1` (commit `718e92ddd899ee369edf5ac4004c0dc673e80a74`).
- Backup da fonte estável: `backup/modelo-estavel-1.4.9-20261224` neste repositório.
- Backup do publicador de produção: mesma branch no repositório `queijoba/PJLite-1`.
- Trabalho experimental anterior (incluindo os materiais posteriores): `backup/tester-antes-sincronizacao-20261224` neste repositório.

O tester usa a mesma árvore de aplicativo da versão estável. A única adaptação de build é a camada PWA, ícones, rotas e CSS mobile de produção em `apply-production-overlay.mjs`, executada após o build no Vercel. O build normal continua compatível com o publicador principal. Ambientes, domínios e dados dos usuários não devem ser copiados de um projeto para outro.

Fluxo de trabalho recomendado: novas alterações primeiro no tester; promover uma revisão testada explicitamente ao principal. Nunca modificar as branches de backup.
