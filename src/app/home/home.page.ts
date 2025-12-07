import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html'
})
export class HomePage implements OnInit {
  cryptos: any[] = [];
  loading = true;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadData();
  }

  loadData(event?: any) {
    this.http.get('https://api.coinlore.net/api/tickers/')
      .subscribe((res: any) => {
        this.cryptos = res.data;
        this.loading = false;
        if (event) event.target.complete();
      });
  }
}
