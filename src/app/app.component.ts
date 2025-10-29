import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavigationComponent } from "./navigation/navigation.component";
import { SectionTextComponent } from "./section-text/section-text.component";
import { EmptySectionComponent } from "./empty-section/empty-section.component";
import { ProductsSectionComponent } from "./products-section/products-section.component";
import { HowWeWorkComponent } from "./how-we-work/how-we-work.component";
import { DeviderComponent } from "./devider/devider.component";
import { FooterComponent } from "./footer/footer.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavigationComponent, SectionTextComponent, EmptySectionComponent, ProductsSectionComponent, HowWeWorkComponent, DeviderComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'frontend-task';
}
