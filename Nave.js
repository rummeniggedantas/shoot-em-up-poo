class Nave extends Entidade {
  #velocidade;
  #mira;
  #energia;
  #cooldown;
  #ultimoTiro;

  constructor(x, y, l, a, vel,mira,energia) {
    super(x, y, l, a);
    this.#velocidade = vel;
    this.#mira = mira;
    this.#energia = energia;
    this.#cooldown = 300;
    this.#ultimoTiro = 0;
  }

  mover(sentido) {
    
    this.setPosX(this.getPosX() + sentido.dx * this.#velocidade);
    this.setPosY(this.getPosY() + sentido.dy * this.#velocidade);
  }

  atirar(){
    const agora = millis();

    // Se o tempo decorrido for menor que o cooldown, não dispara
    if (agora - this.#ultimoTiro < this.#cooldown) {
      return null;
    }

    // Atualiza o registro do último disparo
    this.#ultimoTiro = agora;

    let larguraBala = 6;
    let alturaBala = 15;
    let centroX = this.getPosX() + this.getLargura() / 2 - larguraBala / 2;
    let topoY = this.getPosY() - alturaBala;

      return new Bala(centroX, topoY, larguraBala, alturaBala, 7);
  }

  setVelocidade(v) {
    this.#velocidade = v;
  }

  getVelocidade() {
    return this.#velocidade;
  }

  setMira(m){
    this.#mira = m;
  }
  
  getMira(){
    return this.#mira;
  }

  getEnergia(){
    return this.#energia;
  }

  setEnergia(x){
    this.#energia = x;
  }

  setCooldown(ms) {
    this.#cooldown = ms;
  }

  getCooldown() {
    return this.#cooldown;
  }

  setUltimoTiro(ms) {
    this.#ultimoTiro = ms;
  }

  getUltimoTiro() {
    return this.#ultimoTiro;
  }
}
