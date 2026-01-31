import { CommonModule } from '@angular/common';
import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterModule, CommonModule],
  templateUrl: './home.html',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  styleUrl: './home.css',
})
export class Home implements OnInit, OnDestroy {
  currentLogoIndex = 0;
  logoImages: string[] = [];
  animationInterval: any;

  ngOnInit(): void {
    // Define the three logo images from your public/tarot-logo folder
    this.logoImages = [
      '/tarot-logo/tarotmg-logo-1.PNG',
      '/tarot-logo/tarotmg-logo-2.PNG',
      '/tarot-logo/tarotmg-logo-3.PNG',
    ];

    // Start the animation loop (change image every 500ms)
    this.startAnimation();
  }

  ngOnDestroy(): void {
    // Clean up the interval when component is destroyed
    if (this.animationInterval) {
      clearInterval(this.animationInterval);
    }
  }

  startAnimation(): void {
    this.animationInterval = setInterval(() => {
      this.currentLogoIndex =
        (this.currentLogoIndex + 1) % this.logoImages.length;
    }, 500); // Change image every 500ms (adjust as needed)
  }

  getCurrentLogo(): string {
    return this.logoImages[this.currentLogoIndex];
  }
}
