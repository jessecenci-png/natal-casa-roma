# Natal na Casa Romã — Chama Viva (2026)

Convite digital para 30 de dezembro de 2026. Abertura dos portões às 18h; espetáculo às 19h.

## Google Planilhas — somente para a organização
[Planilha de confirmações](https://docs.google.com/spreadsheets/d/1vlPsJsMgu6zlq4MK9DMdVQqBStAVBcjb7DNsbVO9o5I/edit)

Abas criadas: **Familias**, **Pessoas** e **Resumo**. Não torne a planilha pública porque contém dados pessoais.

## Ativar o formulário
1. Na conta Google jessecenci@gmail.com, abra a planilha.
2. Selecione **Extensões > Apps Script**. Copie integralmente o conteúdo de [integracao-google-apps-script.gs](./integracao-google-apps-script.gs) para o editor e salve.
3. Acesse **Implantar > Nova implantação** e escolha o tipo **Aplicativo da Web**.
4. Selecione **Executar como: você** e **Quem pode acessar: qualquer pessoa**. Revise as permissões e autorize.
5. Copie a URL com final **/exec**.
6. Em [index.html](./index.html), troque `const ENDPOINT = '';` por `const ENDPOINT = 'SUA_URL_EXEC';` e salve a alteração.
7. Faça uma confirmação de teste com acompanhantes. Verifique a aba Familias, a aba Pessoas e a mensagem de sucesso na página. Teste também um declínio de convite.

## Ativar o GitHub Pages
Em **Settings > Pages > Build and deployment**, configure **Deploy from a branch**, branch **main**, pasta **/(root)** e salve. Após o GitHub confirmar a implantação, o endereço previsto é:

https://jessecenci-png.github.io/natal-casa-roma/

**Não divulgue antes de testar um envio completo.** Até inserir o endpoint, o botão informará que a configuração está pendente. O repositório é público, mas a planilha deve permanecer privada.

### Privacidade e operação
- Os visitantes não precisam de conta Google.
- Os nomes, telefones e idades são gravados apenas na planilha.
- O identificador da submissão reduz duplicações em caso de reenvio.
- O Apps Script fica acessível por URL pública, portanto não oferece proteção forte contra spam; é adequado para evento pequeno de uso controlado.
- Após o evento, desative a implantação e exclua dados pessoais quando deixarem de ser necessários.
