const receptek = [
    {
        nev: "Palacsinta",
        hozzavalok: ["tojás", "liszt", "tej", "cukor"]
    },
    {
        nev: "Rántotta",
        hozzavalok: ["tojás", "sajt"]
    },
    {
        nev: "Sajtos paradicsomos omlett",
        hozzavalok: ["tojás", "sajt", "paradicsom"]
    },
    {
        nev: "Grízes tészta",
        hozzavalok: ["liszt", "cukor", "vaj"]
    },
    {
        nev: "Paradicsomos tészta",
        hozzavalok: ["liszt", "paradicsom", "sajt"]
    },
    {
        nev: "Sajtos melegszendvics",
        hozzavalok: ["sajt", "vaj"]
    },
    {
        nev: "Túrós palacsinta",
        hozzavalok: ["tojás", "liszt", "tej", "cukor", "túró"]
    },
    {
        nev: "Csirkés rizs",
        hozzavalok: ["csirke", "rizs", "só"]
    },
    {
        nev: "Sült krumpli",
        hozzavalok: ["krumpli", "só", "olaj"]
    },
    {
        nev: "Rizses hús",
        hozzavalok: ["csirke", "rizs", "só", "olaj"]
    },
    {
        nev: "Krumplipüré",
        hozzavalok: ["krumpli", "vaj", "tej", "só"]
    },
    {
        nev: "Sajtos tészta",
        hozzavalok: ["liszt", "sajt", "vaj"]
    },
    {
        nev: "Tojásos nokedli",
        hozzavalok: ["tojás", "liszt", "só"]
    },
    {
        nev: "Bundás kenyér",
        hozzavalok: ["tojás", "tej", "só", "olaj"]
    },
    {
        nev: "Tejeskávé",
        hozzavalok: ["tej", "cukor"]
    },
    {
        nev: "Csirkepörkölt",
        hozzavalok: ["csirke", "olaj", "só", "paradicsom"]
    },
    {
        nev: "Sajtos krumpli",
        hozzavalok: ["krumpli", "sajt", "vaj"]
    },
    {
        nev: "Paradicsomleves",
        hozzavalok: ["paradicsom", "só", "cukor"]
    },
    {
        nev: "Rizsfelfújt",
        hozzavalok: ["rizs", "tej", "cukor", "tojás"]
    },
    {
        nev: "Túrós csusza",
        hozzavalok: ["liszt", "túró", "tejföl", "só"]
    },
    {
        nev: "Sajtos omlett",
        hozzavalok: ["tojás", "sajt", "só"]
    }
];

const osszetevokTarto = document.getElementById("osszetevok");
const eredmenyTarto = document.getElementById("eredmenyek");

function hozzavalokListazasa(receptek) {
    const hozzavalokSet = new Set();
    receptek.forEach(recept => {
        recept.hozzavalok.forEach(hozzavalo => {
            hozzavalokSet.add(hozzavalo);
        });
    });
    return Array.from(hozzavalokSet);
}

function hozzavalokMegjelenitese(hozzavalok) {
    hozzavalok.forEach(hozzavalo => {
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.id = hozzavalo;
        checkbox.value = hozzavalo;
        const label = document.createElement("label");
        label.htmlFor = hozzavalo;
        label.textContent = hozzavalo;
        const div = document.createElement("div");
        div.appendChild(checkbox);
        div.appendChild(label);
        osszetevokTarto.appendChild(div);
    });
}

function receptekKeresese(receptek) {
    const talalatok = receptek.filter(recept => {
        if (tojas && !recept.hozzavalok.includes("tojás")) {
            return false;
        }
        if (liszt && !recept.hozzavalok.includes("liszt")) {
            return false;
        }
        if (tej && !recept.hozzavalok.includes("tej")) {
            return false;
        }
        if (cukor && !recept.hozzavalok.includes("cukor")) {
            return false;
        }
        if (sajt && !recept.hozzavalok.includes("sajt")) {
            return false;
        }
        if (paradicsom && !recept.hozzavalok.includes("paradicsom")) {
            return false;
        }
        return true;
    });

    return talalatok;
}

function receptekMegjelenitese(talalatok) {
    eredmenyTarto.innerHTML = "";

    if (talalatok.length === 0) {
        eredmenyTarto.textContent = "Nincs találat.";
        return;
    }

    talalatok.forEach(recept => {
        const receptDiv = document.createElement("div");
        receptDiv.textContent = recept.nev;
        eredmenyTarto.appendChild(receptDiv);
    });
}

document.getElementById("keres").addEventListener("click", () => {
    const talalatok = receptekKeresese(receptek);
    receptekMegjelenitese(talalatok);
});