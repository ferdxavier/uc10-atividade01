import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class GamesApiService {
  constructor() {}

  realizaLogin(email: string, password: string) {
    return { success: true, authenticate: true };
  }
}
