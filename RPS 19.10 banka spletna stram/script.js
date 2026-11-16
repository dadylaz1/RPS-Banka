const drsnikZneska = document.getElementById('drsnik-zneska');
const drsnikLet = document.getElementById('drsnik-let');
const drsnikObresti = document.getElementById('drsnik-obresti');

function izracunajObrok() {
    const znesek = Number(drsnikZneska.value);
    const stMesecev = Number(drsnikLet.value) * 12;
    const letnaObrestnaMera = Number(drsnikObresti.value);
    const mesecnaObresta = letnaObrestnaMera / 100 / 12;
    const obrok = znesek * mesecnaObresta / (1 - Math.pow(1 + mesecnaObresta, -stMesecev));

    document.getElementById('izpis-zneska').textContent = znesek.toLocaleString('sl-SI') + ' €';
    document.getElementById('izpis-let').textContent = drsnikLet.value + (drsnikLet.value == 1 ? ' leto' : ' let');
    document.getElementById('izpis-obresti').textContent = String(letnaObrestnaMera).replace('.', ',') + ' %';
    document.getElementById('izpis-obroka').textContent = obrok.toFixed(2).replace('.', ',') + ' €';
}

drsnikZneska.addEventListener('input', izracunajObrok);
drsnikLet.addEventListener('input', izracunajObrok);
drsnikObresti.addEventListener('input', izracunajObrok);
izracunajObrok();

const glasba = new Audio('benkobanka.mp3');
glasba.loop = true;
glasba.preload = 'none';

const gumbGlasbe = document.createElement('button');
gumbGlasbe.type = 'button';
gumbGlasbe.className = 'btn gumb-moder rounded-0 glasba-gumb';
gumbGlasbe.textContent = 'Vklopi glasbo';
gumbGlasbe.setAttribute('aria-pressed', 'false');
gumbGlasbe.setAttribute('aria-label', 'Vklopi glasbo v ozadju');
document.body.append(gumbGlasbe);

const nastavitevGlasbe = 'benko-glasba-vklopljena';
const prikaziStanjeGlasbe = () => {
    const predvaja = !glasba.paused && !glasba.muted;
    gumbGlasbe.textContent = predvaja ? 'Utišaj glasbo' : 'Vklopi glasbo';
    gumbGlasbe.setAttribute('aria-pressed', String(predvaja));
    gumbGlasbe.setAttribute('aria-label', predvaja ? 'Utišaj glasbo v ozadju' : 'Vklopi glasbo v ozadju');
};

if (sessionStorage.getItem(nastavitevGlasbe) === 'true') {
    glasba.play().then(prikaziStanjeGlasbe).catch(() => {
        sessionStorage.removeItem(nastavitevGlasbe);
    });
}

gumbGlasbe.addEventListener('click', async () => {
    if (glasba.paused) {
        try {
            await glasba.play();
            glasba.muted = false;
            sessionStorage.setItem(nastavitevGlasbe, 'true');
            prikaziStanjeGlasbe();
        } catch {
            gumbGlasbe.textContent = 'Dodaj benkobanka.mp3';
            gumbGlasbe.setAttribute('aria-label', 'Datoteka benkobanka.mp3 ni na voljo');
        }
        return;
    }
    glasba.muted = !glasba.muted;
    sessionStorage.setItem(nastavitevGlasbe, String(!glasba.muted));
    prikaziStanjeGlasbe();
});