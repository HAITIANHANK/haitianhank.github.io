import {Component} from '@angular/core';

interface IBookingPrice {
  readonly duration: number;
  readonly serviceId?: string;
  readonly price: number;
}

interface ISpecialtyOption {
  readonly name: string;
  readonly bookingPrices: IBookingPrice[];
}

@Component({
  templateUrl: './booking.component.html',
  styleUrls: ['./booking.component.scss'],
  standalone: true
})
export class BookingComponent {
  private static _baseBookingUrl: string = 'https://book.heygoldie.com/Comfort-Massage-Omaha/checkout';
  protected readonly _bookingPrices: IBookingPrice[] = [
    {
      duration: 30,
      price: 40
    },
    {
      duration: 60,
      price: 60
    },
    {
      duration: 90,
      price: 90
    },
    {
      duration: 120,
      price: 120
    },
  ];

  protected readonly _specialtyOptions: ISpecialtyOption[] = [
    {
      name: 'Couples Massage',
      bookingPrices: [
        {
          duration: 30,
          price: 80
        },
        {
          duration: 60,
          price: 120
        },
        {
          duration: 90,
          price: 180
        },
        {
          duration: 120,
          price: 240
        }
      ]
    },
    {
      name: 'Prenatal Massage',
      bookingPrices: [
        {
          duration: 30,
          price: 50
        },
        {
          duration: 60,
          price: 70
        },
        {
          duration: 90,
          price: 100
        }
      ]
    },
    {
      name: 'Cupping Therapy',
      bookingPrices: [
        {
          duration: 30,
          price: 40
        }
      ]
    },
    {
      name: 'Gua Sha',
      bookingPrices: [
        {
          duration: 30,
          price: 40
        }
      ]
    },
    {
      name: 'Aromatherapy',
      bookingPrices: [
        {
          duration: 60,
          price: 70
        }
      ]
    },
    // TODO Get translation
    {
      name: 'TODO GET TRANSLATION',
      bookingPrices: [
        {
          duration: 60,
          price: 70
        }
      ]
    }
  ];

  /**
   * navigates to the
   * @protected
   */
  protected _onNavToBooking(serviceId?: string): void {
    let bookingUrl: string = BookingComponent._baseBookingUrl;
    if (serviceId)
      bookingUrl += '?serviceIds=' + serviceId;

    window.open(bookingUrl, '_blank');
  }
}
