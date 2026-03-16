export function megjelenites(allat={fajnev,kep,tipus,atlagEletkor,erdekesseg}, ARTICLEELEM) {
    let kod = `<div class="kartya-oszlop">
                    <div class="kartya">
                    <h4 class="kartya-fajnev">${allat.fajnev}</h4>
                        <img class="kartya-kep" src="${allat.kep}" alt="${allat.fajnev}">
                        <div class="kartya-tartalom">
                            <p>${allat.tipus}</p>
                            <p>Átlagéletkor: ${allat.atlagEletkor}</p>
                            <p>${allat.erdekesseg}</p>
                        </div>
                    </div>
                </div>`;
        ARTICLEELEM.innerHTML += kod;
}