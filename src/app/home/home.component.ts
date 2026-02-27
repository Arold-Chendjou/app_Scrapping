import { Component, OnInit } from '@angular/core';
import { ScrappingService } from '../scrapping.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  currentDate: string = '';
  scrappedData: any[] = [];
  selectedOffer: any = null;
  temperature: number = 0;
  city: string = '';
  country: string = '';

  constructor(
    private scrappingService: ScrappingService,
    private http: HttpClient) {}

  ngOnInit() {
    this.scrappedData = this.scrappingService.getData();
    console.log ('scrapped data', this.scrappedData);
    this.updateDate();
    this.getLocation();
  }

  updateDate(): void {
    const today = new Date();
    this.currentDate = today.toLocaleDateString();
  }

  get previewData() {
    return this.scrappedData.slice(0, 3); // Preview les 3 premières
  }

  viewOffer(offer: any) {
    this.selectedOffer = offer;
  }

  getLocation() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(position => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        this.getWeather(lat, lon);
      });
    }
  }

  getWeather(lat: number, lon: number) {
    const apiKey = '7ca2727d48f3185c1b556f5a316eb5f5';
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

    this.http.get<any>(url).subscribe(data => {
      this.temperature = data.main.temp;
      this.city = data.name;
      this.country = data.sys.country;
    });
  }
}
