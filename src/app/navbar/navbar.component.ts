import {Component} from '@angular/core';
import {Router} from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss', '../../styles.scss'],
  standalone: true
})
export class NavbarComponent {
  constructor(private readonly _router: Router) {
  }

  /**
   * handles when book now is clicked
   * @protected
   */
  protected _onBookNowClick(): void {
    this._router.navigate(['/booking']).then();
  }

  /**
   * handles when about is clicked
   * @protected
   */
  protected _onAboutClick(): void {
    this._router.navigate(['/about']).then();
  }

  /**
   * handles when home is clicked
   * @protected
   */
  protected _onHomeClick(): void {
    this._router.navigate(['/home']).then();
  }

  protected _onGetDirectionsClick(): void {
    window.open('https://www.google.com/maps/place/Comfort+Massage+Therapy+of+Omaha/data=!4m2!3m1!1s0x0:0x8fe65011bf2f29d3?sa=X&ved=1t:2428&ictx=111', '_blank');
  }
}
