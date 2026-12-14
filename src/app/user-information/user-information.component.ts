import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { HttpService } from '../http.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-information',
  templateUrl: './user-information.component.html',
  styleUrls: ['./user-information.component.css'],
  standalone: false,
})
export class UserInformationComponent {
  constructor(
    private Http: HttpClient,
    private HttpService: HttpService,
    private router: Router
  ) {}

  PastHistory: Observable<any> = this.HttpService.GetPastOrders();
  RandomNumbers = of(1, 2, 3, 4, 6);
}
