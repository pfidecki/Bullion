const formularz = document.getElementById('formularz');
const poleImie = document.getElementById('imie');
const poleOpis = document.getElementById('opis');
const listaOgloszen = document.querySelector('.live');

const kluczLive = 'bullion-live';
const wpisyLive = JSON.parse(localStorage.getItem(kluczLive) || '[]');

function pokazOgloszenie(wpis) {
    const ogloszenie = document.createElement('div');
    const autor = document.createElement('h3');
    const tresc = document.createElement('p');

    autor.textContent = wpis.imieINazwisko;
    tresc.textContent = wpis.opis;

    ogloszenie.append(autor, tresc);
    listaOgloszen.append(ogloszenie);
}

wpisyLive.forEach(pokazOgloszenie);

formularz.onsubmit = () => {
    const imieINazwisko = poleImie.value.trim();
    const opis = poleOpis.value.trim();

    if (!imieINazwisko || !opis) {
        (imieINazwisko ? poleOpis : poleImie).focus();
        return false;
    }

    const wpis = { imieINazwisko, opis };
    wpisyLive.push(wpis);
    localStorage.setItem(kluczLive, JSON.stringify(wpisyLive));

    pokazOgloszenie(wpis);
    formularz.reset();
    return false;
};