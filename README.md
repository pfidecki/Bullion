# Bullion
Bullion (Bulletin Board) - to projekt na lekcję, który pozwala ucznią tworzyć publiczne ogłoszenia w celu spotkania się.

Przykłady:

- Kto idzie do lidla na długiej przerwie?
- Potrzebuje pomocy w nauce matematyki, spotkajmy się w bibliotece.
- Ktoś idzie na obiad?

Projekt jest realizowany przez najwieksze zmysły, najwwybitniejszych uczniów.

## Uruchomienie Bulliona i logowanie do panelu

1. Zainstaluj Node.js w wersji 20.6 lub nowszej.
2. Pobierz repozytorium i otwórz folder Bullion w VS Code.
3. Zainstaluj zależności w terminalu PowerShell.

   ```powershell
   npm.cmd install
   ```

4. W folderze obok `server.js` utwórz plik `.env`.

   ```env
   ADMIN_LOGIN=admin@example.com
   ADMIN_PASSWORD="wstaw-tutaj-haslo"
   ```

   Ustaw własny login i hasło do lokalnej kopii. Plik `.env` jest
   ignorowany przez Git i każdy tworzy go u siebie.

5. Uruchom serwer.

   ```powershell
   node --env-file=.env server.js
   ```

6. Otwórz [stronę główną](http://localhost:3000/) albo
   [panel administratora](http://localhost:3000/admin).
   Do panelu wpisz dane ustawione w `.env`.

Po zalogowaniu możesz publikować wpisy w sekcji „Aktualności TTC”.
Wpisy zapisują się w lokalnym pliku `aktualnosci.json`.


