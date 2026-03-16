import { kartyakMegjelenit } from "./kartyak.js";

export function rendezEsemenyKezelok(lista) {
    let nevNoELEM = document.getElementById("nev_no");
    let nevCsokELEM = document.getElementById("nev_csokk");
    let korNoELEM = document.getElementById("kor_no");
    let korCsokELEM = document.getElementById("kor_csokk");

    nevNoELEM.addEventListener("click", function (event) {
        lista.sort(function (a, b) {
           return a.fajnev < b.fajnev ? -1 : +1;
        });
        kartyakMegjelenit(lista);
    });
    nevCsokELEM.addEventListener("click", function (event) {
        lista.sort(function (a, b) {
            return a.fajnev > b.fajnev ? -1 : +1;
        });
        kartyakMegjelenit(lista);
    });
    korNoELEM.addEventListener("click", function (event) {
        lista.sort(function (a, b) {
            return a.atlagEletkor - b.atlagEletkor;
        });
        kartyakMegjelenit(lista);
    });
    korCsokELEM.addEventListener("click", function (event) {
        lista.sort(function (a, b) {
            return b.atlagEletkor - a.atlagEletkor;
        });
        kartyakMegjelenit(lista);
    });}

export function szuresek(LISTA) {
    const SZUROGOMBOK = document.querySelectorAll(".szures button");
    console.log(SZUROGOMBOK);
    SZUROGOMBOK.forEach(function (gombElem) {
        gombElem.addEventListener("click", function (event) {
            console.log(event.target.innerText);
            let szuro = event.target.innerText;
            const result = LISTA.filter(function (a) {
                return a.tipus === szuro;
            })
            console.log(result)
        })
    })
}
