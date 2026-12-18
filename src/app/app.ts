import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { initFlowbite } from 'flowbite/lib/esm/components';
import { NavBar } from './components/common/nav-bar/nav-bar';
import { Hero } from './components/common/hero/hero';



@Component({
  imports: [RouterOutlet,NavBar,Hero],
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
