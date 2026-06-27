import { Component } from '@angular/core';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-linkedin-poster',
  standalone: true,
  imports: [],
  templateUrl: './linkedin-poster.component.html',
  styleUrl: './linkedin-poster.component.css'
})
export class LinkedinPosterComponent {
  downloadImage() {
    const element = document.querySelector('.poster-container') as HTMLElement;
    if (element) {
      html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#f0f2f5'
      }).then(canvas => {
        const link = document.createElement('a');
        link.download = 'linkedin-poster.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
      });
    }
  }
}
