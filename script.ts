class Bunka {
    private board: any;
    private bunka: number;
    constructor(bunka: number) {
        this.bunka = bunka;
    }
    vykresleni() {
        const board = document.getElementById("gameBoard")!;
        for (let i = 0; i < 20; i++) {
            const policko = document.createElement("div");
            policko.classList.add("tile"); // Add a class for styling
            board.appendChild(policko);
        }
    }
}
class Front extends Bunka {
    frontToBack() {
        
    }
}
class Back extends Bunka {

}
for(let i =0; i < 20; i++) {
    const kartaFront = new Front(i)
    const kartaBack = new Back(i)
    console.log(kartaFront);
}
const bunka = new Bunka(0);
bunka.vykresleni();


//jeste nefunguje
function startGame() {
    let sekundy: any;
    if (sekundy > 0) {
        return;
    }
    const casomira = document.getElementById("casomira")!;
    sekundy = 0;
    const interval = setInterval(() => {
        sekundy++;
        casomira.textContent = `Čas: ${sekundy} s`;
    }, 1000);
}