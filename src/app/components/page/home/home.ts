import { Component } from '@angular/core';
import { Hero } from '../../common/hero/hero';

@Component({
  imports: [Hero],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
