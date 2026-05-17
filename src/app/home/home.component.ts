import {Component} from '@angular/core';
import {Router} from '@angular/router';

interface ISvcImgWithCaption {
  readonly src: string;
  readonly caption: string;
}

@Component({
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  standalone: true
})
export class HomeComponent {
  protected readonly _svcImgsWithCaption: ISvcImgWithCaption[] = [
    {
      src: 'images/prenatal-massage.png',
      caption: 'Swedish Massage'
    },
    {
      src: 'images/prenatal-massage.png',
      caption: 'Deep Tissue Massage'
    },
    {
      src: 'images/prenatal-massage.png',
      caption: 'Tui Na/Chinese Massage'
    },
    {
      src: 'images/prenatal-massage.png',
      caption: 'Hot Stone Massage'
    },
    {
      src: 'images/prenatal-massage.png',
      caption: 'Aromatherapy Massage'
    },
    {
      src: 'images/prenatal-massage.png',
      caption: 'Sports Massage'
    },
    {
      src: 'images/prenatal-massage.png',
      caption: 'Prenatal Massage'
    },
    {
      src: 'images/prenatal-massage.png',
      caption: 'Couples Massage'
    },
    {
      src: 'images/prenatal-massage.png',
      caption: 'Cupping Therapy'
    },
  ];

  constructor(private readonly _router: Router) {
  }

  /**
   * handles when a service option is clicked
   * @protected
   */
  protected _onServiceOptionClick(): void {
    this._router.navigate(['/booking']).then();
  }
}
