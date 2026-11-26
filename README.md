[README.md](https://github.com/user-attachments/files/35487438/README.md)
# Los Pescadores FC — site oficial

Site estático responsivo, com escudo e camisa fornecidos pelo clube. Funciona sem servidor e pode ser publicado gratuitamente.

## Abrir no computador
Extraia o ZIP e abra `index.html` no navegador.

## Dados do clube já cadastrados
- Fundação: 30 de junho de 2025.
- Primeiro campeonato: Tche League, em 6 de setembro de 2025.
- BEMCUP: julho de 2026, semifinalista.
- Elenco: 10 jogadores informados pelo clube.

Os números ainda não informados aparecem como "—". Nenhum resultado de partida ou gol foi inventado.

## Atualizar o site
Edite `data.js` para atualizar elenco, partidas, gols e história. Para atualizar a artilharia, inclua os goleadores em cada partida finalizada, por exemplo:

`{ date: "2026-11-20", opponent: "Time adversário", homeScore: 3, awayScore: 1, status: "played", scorers: [{ name: "Theo Becker", goals: 2 }, { name: "Lucas Petry", goals: 1 }] }`

## Publicar gratuitamente com GitHub Pages
1. Crie uma conta em https://github.com/
2. Clique em **New repository** e dê o nome `los-pescadores`; marque **Public**.
3. No repositório, use **Add file → Upload files**.
4. Envie todos os arquivos e a pasta `assets`.
5. Clique em **Commit changes**.
6. Vá a **Settings → Pages**.
7. Em **Build and deployment**, escolha **Deploy from a branch**.
8. Selecione branch `main` e pasta `/ (root)`, depois **Save**.
9. Aguarde a publicação. O endereço será parecido com `https://SEU-USUARIO.github.io/los-pescadores/`.

O endereço exato depende do seu nome de usuário do GitHub. O GitHub Pages oferece hospedagem gratuita para sites estáticos em repositórios públicos.
