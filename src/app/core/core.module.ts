import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/layout/header/header.component';
import { FooterComponent } from './components/layout/footer/footer.component';
import { LandingComponent } from './components/layout/landing/landing.component';
import {RouterLink, RouterModule} from '@angular/router';



@NgModule({
    declarations: [
        HeaderComponent,
        FooterComponent,
        LandingComponent
    ],
  exports: [
    HeaderComponent,
    LandingComponent,
    FooterComponent
  ],
  imports: [
    CommonModule,
    RouterLink,
    RouterModule
  ]
})
export class CoreModule { }
