let n1,n2,h1,h2,municao1 = [], municao2 = [];
async function setup() {
  createCanvas(400, 400);

  const dadosControles = await loadJSON('controles.json');
  Controles.carregar(dadosControles);
  
  n1 = new Nave(200, 200, 50, 50, 3, Globais.NORTE,100);
  n2 = new Nave(200, 100, 50, 50, 3, Globais.SUL,100);
  h1 = new Hud (20,20,100,20,"blue");

}

function draw() {
  background(220);
  if (!n1 || !n2) return;
  const cmd1 = Controles.lerJogador('jogador1')
  const cmd2 = Controles.lerJogador('jogador2')
  n1.show();
  n1.mover(cmd1);
  n2.show();
  n2.mover(cmd2);
  h1.show();
  if (cmd1.tiro) {
    const novaBala = n1.atirar();
    if (novaBala)
      municao1.push(novaBala);
  }

  if (cmd2.tiro) {
    const novaBala = n2.atirar();
    if (novaBala) 
      municao2.push(novaBala);
  }

  removerMunicao();
  executaColisao();

  
}

function removerMunicao(){

  for (let i = municao1.length - 1; i >= 0; i--) {
    municao1[i].automover(-1,"y");
    municao1[i].show();

    if (municao1[i].foraDaTela()) {
      municao1.splice(i, 1);
    }
    
  }

  for (let i = municao2.length - 1; i >= 0; i--) {
    municao2[i].automover(1,"y");
    municao2[i].show();

    if (municao2[i].foraDaTela()) {
      municao2.splice(i, 1);
    }
    
  }
}

function executaColisao(){
  for(let i=0;i<municao1.length;i++){
    if (Colisor.verificar(municao1[i], n2)) {
      if (municao1[i].getTipo() === "Bala" && n2.getTipo() === "Nave") {
        console.log("Uma bala atingiu uma nave2!");
        let d = n2.getEnergia();
        d--;
        n2.setEnergia(d);
        console.log(n2.getEnergia());
      }
    }
  }

  for(let i=0;i<municao2.length;i++){
    if (Colisor.verificar(municao2[i], n1)) {
      if (municao2[i].getTipo() === "Bala" && n2.getTipo() === "Nave") {
        console.log("Uma bala atingiu uma nave1!");
        let d = n1.getEnergia();
        d--;
        n1.setEnergia(d);
        console.log(n1.getEnergia());
      }
    }
  }
}
