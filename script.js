const formularz = document.getElementById('formularz');
const poleImie = document.getElementById('imie');
const poleOpis = document.getElementById('opis');
const listaOgloszen = document.querySelector('.live');

formularz.onsubmit = () => {
    const imieINazwisko = poleImie.value.trim();
    const opis = poleOpis.value.trim();

    if (!imieINazwisko || !opis) {
        (imieINazwisko ? poleOpis : poleImie).focus();
        return false;
    }

    const ogloszenie = document.createElement('div');
    const autor = document.createElement('h3');
    const tresc = document.createElement('p');

    autor.textContent = imieINazwisko;
    tresc.textContent = opis;

    ogloszenie.append(autor, tresc);
    listaOgloszen.append(ogloszenie);
    formularz.reset();
    return false;
};
