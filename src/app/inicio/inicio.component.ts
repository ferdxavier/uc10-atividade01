import { Component, OnInit } from '@angular/core';

interface Jogo {
  url: string;
  description: string;
  imgDescription: string;
  title: string;
  price: number;
}

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css'],
})
export class InicioComponent implements OnInit {
  jogos: Jogo[] = [];

  constructor() {}

  ngOnInit(): void {
    this.jogos = [
      {
        url: './assets/img/jogo1.PNG',
        title: 'Papel de parede',
        imgDescription: 'Descrição jogo 1',
        price: 199.99,
        description: `Adesivos de frases e estampas podem ser aplicados em paredes, 
           móveis, vidros e portas, transformando espaços com facilidade.`,
      },
      {
        url: './assets/img/jogo2.PNG',
        title: 'Mário Bros',
        imgDescription: 'Descrição jogo 2',
        price: 159.99,
        description: `É uma das franquias de jogos eletrônicos mais icônicas e bem-sucedidas
         da história, criada pela Nintendo e pelo designer Shigeru Miyamoto...`,
      },
      {
        url: './assets/img/jogo3.PNG',
        title: 'Joystick',
        imgDescription: 'Descrição jogo 3',
        price: 1199.99,
        description: `O Joystick é um dispositivo de entrada utilizado em computadores e 
        consoles de videogame para controlar ações e movimentos...`,
      },
      {
        url: './assets/img/jogo1.PNG',
        title: 'Papel de parede',
        imgDescription: 'Descrição jogo 1',
        price: 199.99,
        description: `Adesivos de frases e estampas podem ser aplicados em paredes, 
           móveis, vidros e portas, transformando espaços com facilidade.`,
      },
      {
        url: './assets/img/jogo2.PNG',
        title: 'Mário Bros',
        imgDescription: 'Descrição jogo 2',
        price: 159.99,
        description: `É uma das franquias de jogos eletrônicos mais icônicas e bem-sucedidas
         da história, criada pela Nintendo e pelo designer Shigeru Miyamoto...`,
      },
      {
        url: './assets/img/jogo3.PNG',
        title: 'Joystick',
        imgDescription: 'Descrição jogo 3',
        price: 1199.99,
        description: `O Joystick é um dispositivo de entrada utilizado em computadores e 
        consoles de videogame para controlar ações e movimentos...`,
      },
    ];
  }
}
