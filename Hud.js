class Hud extends Entidade{
      #cor;
      #borda;
      #texto;
      #temTexto;  
      constructor(x,y,l,a,cor,borda){
        super(x,y,l,a);
        this.#cor = cor;
        this.#borda =borda;
        this.#texto = "";
        this.#temTexto = false;
      }
      show(){
        fill(this.#cor);
        super.show();
        
      }
      getCor(){
        return this.#cor;
      }
      setCor(c){
        this.#cor = c;
      }  
}