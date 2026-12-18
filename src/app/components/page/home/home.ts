import { Component } from '@angular/core';
import { Hero } from '../../common/hero/hero';
import { InfoCard } from '../../common/home-component/info-card/info-card';
import { Footer } from '../../common/footer/footer';

@Component({
  imports: [Hero,InfoCard,Footer],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
