import { megjelenites } from "./kartya.js";

export function kartyakMegjelenit(LISTA) {
    const ARTICLEELEM = document.querySelector("article");
    const atlagEletkorELEM = document.querySelector(".atlageletkor")

    let kor = LISTA.reduce(function (ossz, atlag) {
        return ossz + atlag.atlagEletkor;
    }, 0);

    atlagEletkorELEM.innerHTML = `<p>Átlagéletkor: ${kor / LISTA.length} év</p>`
    ARTICLEELEM.innerHTML = "";
    LISTA.forEach(function (allat) {
        megjelenites(allat, ARTICLEELEM);
    })
}

