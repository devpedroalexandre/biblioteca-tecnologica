# RESUMO DE CONTINUIDADE (colar no Claude do NOTEBOOK)

Você é o desenvolvedor deste projeto no NOTEBOOK. Todo o trabalho foi feito e testado antes em outro computador (o desktop). Sua missão: **deixar o projeto funcionando aqui no notebook, igual ao desktop**, e me avisar o que funcionou e o que não funcionou. **Não afirme que algo foi testado se você não testou.**

## 1. Quem sou eu e como trabalhar comigo
- Sou aluno iniciante do 4º período de ADS. Apresento o **Backend hoje** e o **Mobile amanhã**, e preciso explicar o código linha por linha.
- Responda em **português do Brasil**, em linguagem simples, passo a passo, avisando o que vai fazer antes de mexer.
- **Todo código sem comentários**, com a escrita mais simples possível (de iniciante).
- **Não** adicione funcionalidades, bibliotecas ou telas novas. **Não** refaça o que já funciona. **Não** altere o Backend sem eu pedir.
- Faça alterações **pequenas** e explique cada uma.
- Eu **não** tenho pendrive e **não** vou usar cabo USB. Tudo vem pela internet/OneDrive.

## 2. O projeto: Biblioteca Tecnológica
Duas pastas: `BACKEND` (Java 17+ / Spring Boot 3.5.16 / Maven / JPA / H2 em memória / Bean Validation) e `ANDROID` (Kotlin / Jetpack Compose / Retrofit + Gson / Coroutines; Gradle 9.6.0, AGP 9.4.1, Kotlin 2.2.10).

**API (só GET e POST, sem PUT/PATCH/DELETE):**
| Verbo | Rota | Resultado |
|---|---|---|
| GET | `/livros` | 200, lista (4 livros iniciais) |
| GET | `/livros/{id}` | 200, ou 404 (corpo padrão do Spring) |
| POST | `/livros` | 201 criado, ou 400 (título vazio, sem `disponivel`, capa inválida, JSON inválido) |

Livros iniciais: 1 O Senhor dos Anéis (disponível, `aneis`), 2 Harry Potter (indisponível, `harry`), 3 Dom Casmurro (disponível, `dom`), 4 1984 (indisponível, `orwel`). A 5ª capa aceita é `principe`. O backend guarda só o **código** da capa; as imagens ficam no app (`res/drawable`).

Backend: porta **8089** (`application.properties`). Pacotes: controller, service, repository, entity, dto, mapper, exception. Classe principal `BibliotecaApplication`; carga inicial em `CargaInicial`; `LivroNaoEncontradoException` (com `@ResponseStatus(NOT_FOUND)`). Não existe `ApiExceptionHandler`: o 400 de validação é o padrão do Spring.

Android: `LivroApi.kt` usa a URL base **`http://127.0.0.1:8089/`** (com `adb reverse`). Manifest tem `INTERNET` e `usesCleartextTraffic="true"`. Tela única: título, busca por ID (GET /livros/{id}), carrossel "Todos os livros" (GET /livros) e formulário de cadastro (título, Checkbox "Disponível", escolha de 1 entre 5 capas, botão Cadastrar → POST + novo GET). Pacote `com.example.android`, atividade `.MainActivity`.

## 3. O que já foi testado NO DESKTOP (não no notebook)
- Backend compilou e respondeu corretamente: GET lista (200), GET /1 (200), GET /99 (404), POST válido (201), POST título vazio / sem disponibilidade / capa `xyz` / `"disponivel":"abc"` (400).
- App compilou (`assembleDebug` = BUILD SUCCESSFUL) e rodou no emulador **Medium_Phone** (Android 37.0, x86_64, Google APIs): lista, busca por ID 3, busca por ID 99 ("Livro não encontrado."), cadastro (ID 5) funcionaram.
- No notebook **nada disso foi verificado ainda**.

## 4. O que fazer agora no NOTEBOOK (nesta ordem)
1. **Conferir o ambiente** (sem instalar nada ainda): `java -version`, onde está o SDK Android (`%LOCALAPPDATA%\Android\Sdk`?), `adb devices`, lista de AVDs (`emulator -list-avds` deve mostrar `Medium_Phone`), e se IntelliJ e Android Studio abrem. Diga o que está faltando.
2. **Achar o projeto.** Ele vem em `bibliothec-mobile_para-notebook.zip` (OneDrive pessoal). Se ainda não estiver no notebook, me diga; o ZIP contém `BACKEND`, `ANDROID`, `DOCUMENTACAO`. Extrair em um caminho curto, sem acento e sem espaço: `C:\biblioteca`.
3. **Backend:** compilar e subir na 8089. Não há `mvnw`. Use o Maven embutido do IntelliJ (procure `mvn.cmd` dentro da pasta de instalação do IntelliJ, em `plugins\maven\lib\maven3\bin`) ou rode `BibliotecaApplication` pelo IntelliJ. Comandos usados no desktop: `mvn -q clean package -DskipTests` e `java -jar target\biblioteca-0.0.1-SNAPSHOT.jar`. A 1ª compilação precisa de internet (no desktop usei `-o`, offline, porque o cache já existia; **aqui não use `-o` na 1ª vez**).
4. **Testar o Backend** com `curl` ou PowerShell (`Invoke-WebRequest http://localhost:8089/livros -UseBasicParsing`). Repetir os 7 casos da seção 3. No POST com acento, mande o corpo em UTF-8 por arquivo (`curl --data-binary @arquivo.json`), senão o terminal do Windows corrompe o acento e dá 400 falso.
5. **App:** o projeto exige **Java 25** (`gradle/gradle-daemon-jvm.properties`, `toolchainVersion=25`); o Gradle baixa sozinho (foojay), precisa de internet. Compilar: `.\gradlew.bat :app:assembleDebug` (na pasta ANDROID). O `local.properties` não vai no ZIP; o Android Studio cria sozinho (ou crie com `sdk.dir=` apontando o SDK deste notebook).
6. **Emulador:** subir `Medium_Phone`, esperar o boot completo, depois: `adb reverse tcp:8089 tcp:8089` e `adb reverse --list` (deve mostrar `tcp:8089 tcp:8089`). Instalar: `adb install -r app\build\outputs\apk\debug\app-debug.apk`. Abrir: `adb shell am start -n com.example.android/.MainActivity`.
7. **Provar no emulador** (com captura de tela: `cmd /c "adb exec-out screencap -p > arquivo.png"` e abrir a imagem): a lista com os 4 livros aparece; buscar ID 3; buscar ID 99; cadastrar "O Pequeno Príncipe" com a capa do Pequeno Príncipe → "Livro cadastrado com sucesso! ID: 5". Não use coordenadas fixas de toque do desktop: tire a captura e calcule de novo.
8. **Terminar** deixando o Backend **reiniciado** (para o banco voltar a só 4 livros) e me dizendo exatamente o que passou, o que falhou e o que não deu para testar.

## 5. Armadilhas já encontradas (evite repetir)
- `10.0.2.2` **não funcionou** no desktop; por isso usamos `127.0.0.1` + `adb reverse`. O `adb reverse` **some** quando o emulador reinicia.
- Depois de `adb install` + `force-stop`, a tela do emulador pode ficar **preta**: abra o app de novo com `am start`.
- **Nunca** use `taskkill /IM java.exe` (derruba o IntelliJ e o Gradle). Encerre só o processo que você iniciou, por PID. Se a porta 8089 já estiver em uso por outro processo, **não o mate**: me avise ou use outra porta só para teste.
- O banco é H2 em memória: ao reiniciar o Backend, os livros cadastrados somem. Teste cadastros e **reinicie o Backend** depois, para o ID do Pequeno Príncipe voltar a ser 5.
- No PowerShell 5.1, textos como "AnÃ©is" na tela são só problema de codificação do terminal; a API está correta.
- Não crie outro emulador nem baixe outra imagem de sistema sem eu autorizar. Eu já instalei o `Medium_Phone` aqui.

## 6. Documentação já pronta (pasta `DOCUMENTACAO` dentro do ZIP)
`1-BACKEND-explicacao.pdf`, `2-MOBILE-explicacao.pdf` (explicação linha a linha, glossário, perguntas do professor, roteiro) e `3-PASSO-A-PASSO-NOTEBOOK.pdf` (instalação e roteiro do dia). Não precisa refazer.
