import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { initFlowbite } from 'flowbite/lib/esm/components';
import { NavBar } from './components/common/nav-bar/nav-bar';
import { Hero } from './components/common/hero/hero';
import { Product } from './components/page/product/product';



@Component({
  imports: [RouterOutlet,NavBar,Product],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {
  protected readonly title = signal('custome-app');

  ngOnInit(): void {
    initFlowbite();
  }

}
