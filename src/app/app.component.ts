import {Component, OnInit} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {NavbarComponent} from './navbar/navbar.component';
import {ReactiveFormsModule} from '@angular/forms';
import {AuthService} from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent,ReactiveFormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'Digital-Banking-Web';
  constructor(private authService: AuthService) { }
  ngOnInit(): void {

    this.authService.loadJwtTokenFromLocalStorage();
  }
}
