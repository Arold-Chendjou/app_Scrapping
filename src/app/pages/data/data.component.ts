import { Component, OnInit } from '@angular/core';
import { ScrappingService } from 'src/app/scrapping.service'; // adapte le chemin si besoin

@Component({
  selector: 'app-data',
  templateUrl: './data.component.html',
  styleUrls: ['./data.component.scss']
})
export class DataComponent implements OnInit {
  scrappedData: any[] = [];
  searchText: string = '';
  selectedSite: string = '';
  currentPage: number = 1;
  itemsPerPage: number = 3;
  selectedOffer: any = null;
  

  constructor(private scrappingService: ScrappingService) {}

  ngOnInit() {
    this.scrappedData = this.scrappingService.getData(); // récupère les données ici
  }

  get sites() {
    return [...new Set(this.scrappedData.map(data => data.nom_du_site))];
  }

  filteredData() {
    let filtered = this.scrappedData;

    if (this.searchText) {
      filtered = filtered.filter(data =>
        data.titre_offre?.toLowerCase().includes(this.searchText.toLowerCase()) ||
        data.descriptif_offre?.toLowerCase().includes(this.searchText.toLowerCase()) ||
        data.nom_du_site?.toLowerCase().includes(this.searchText.toLowerCase())
      );
    }

    if (this.selectedSite) {
      filtered = filtered.filter(data => data.nom_du_site === this.selectedSite);
    }

    return filtered.slice(
      (this.currentPage - 1) * this.itemsPerPage,
      this.currentPage * this.itemsPerPage
    );
  }

  totalPages() {
    return Array(Math.ceil(this.filteredData().length / this.itemsPerPage))
      .fill(0)
      .map((_, i) => i + 1);
  }

  viewOffer(offer: any) {
    this.selectedOffer = offer;
  }

  goToPage(page: number) {
    this.currentPage = page;
  }

  previousPage() {
    if (this.currentPage > 1) this.currentPage--;
  }

  nextPage() {
    if (this.currentPage < this.totalPages().length) this.currentPage++;
  }


}
