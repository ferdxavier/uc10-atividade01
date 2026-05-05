import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GamesApiService } from '../api/games-api.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent implements OnInit {
  email: string = '';
  password: string = '';
  errorMessage: string = '';

  constructor(
    private router: Router,
    private gamesApiServiceApi: GamesApiService,
  ) {}

  ngOnInit(): void {}

  handleLogin() {
    if (this.email === '') {
      this.errorMessage = 'Email não informado.';
      return;
    }
    if (this.password === '') {
      this.errorMessage = 'Senha não informada.';
      return;
    }

    let result = this.gamesApiServiceApi.realizaLogin(
      this.email,
      this.password,
    );
    if (result.success && result.authenticate) {
      this.router.navigate(['/inicio']);
    }
  }
}
