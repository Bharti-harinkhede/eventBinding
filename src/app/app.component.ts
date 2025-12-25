import { Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})

export class AppComponent implements OnInit {
  ngOnInit(): void {
  }
  fullNameValue: string = '';

  onSearchFullName(ele: HTMLInputElement): void {
    this.fullNameValue = ele.value;
    ele.value = ''; // clear input
  }

  emailValue: string = '';

  onSearchEmail(ele: HTMLInputElement): void {
    this.emailValue = ele.value;
    ele.value = ''; // clear input
  }

  mobileValue: string = '';

  onSearchMobile(ele: HTMLInputElement): void {
    this.mobileValue = ele.value;
    ele.value = ''; // clear input
  }

  usernameValue: string = '';

  onSearchUsername(ele: HTMLInputElement): void {
    this.usernameValue = ele.value;
    ele.value = ''; // clear input
  }

}
