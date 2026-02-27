import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ScrappingService {

  private scrappedData = [
    {
      nom_du_site: "Banque africaine de développement",
      titre_offre: "EOI - Review Concept Notes and Project Proposals of Applicants for the Fourth Call of Proposals on Gender Transformative Methane Reduction Projects in Africa - PECG",
      descriptif_offre: "Individual Consultant",
      date_ouverture: "2024-12-18",
      date_cloture: "2025-01-03",
      lien_offre: "https://www.afdb.org/fr/about-us/careers/current-vacancies/consultants"
  },
  {
      nom_du_site: "Banque africaine de développement",
      titre_offre: "EOI - SAP CML Consultant - SNBT",
      descriptif_offre: "Individual Consultant",
      date_ouverture: "2024-12-17",
      date_cloture: "2024-12-24",
      lien_offre: "https://www.afdb.org/fr/about-us/careers/current-vacancies/consultants"
  },
  {
      nom_du_site: "Banque africaine de développement",
      titre_offre: "EOI - Senior Agriculture Finance & Food Policy Consultant - AHAI",
      descriptif_offre: "Individual Consultant",
      date_ouverture: "2024-12-17",
      date_cloture: "2024-12-30",
      lien_offre: "https://www.afdb.org/fr/about-us/careers/current-vacancies/consultants"
  },
  {
      nom_du_site: "Banque africaine de développement",
      titre_offre: "EOI - Consultant for drafting the 2024 Annual Report – Desert to Power - PERN",
      descriptif_offre: "Individual Consultant",
      date_ouverture: "2024-12-17",
      date_cloture: "2024-12-30",
      lien_offre: "https://www.afdb.org/fr/about-us/careers/current-vacancies/consultants"
  },
  {
      nom_du_site: "Banque africaine de développement",
      titre_offre: "EOI - Individual Consultant Analyst - AHAI",
      descriptif_offre: "Individual Consultant",
      date_ouverture: "2024-12-16",
      date_cloture: "2024-12-30",
      lien_offre: "https://www.afdb.org/fr/about-us/careers/current-vacancies/consultants"
  },
  {
      nom_du_site: "Banque africaine de développement",
      titre_offre: "EOI - Logistics Consultancy on the SPV Creation for the Nigeria Fiber Forward project - PITD",
      descriptif_offre: "Individual Consultant",
      date_ouverture: "2024-12-16",
      date_cloture: "2024-12-24",
      lien_offre: "https://www.afdb.org/fr/about-us/careers/current-vacancies/consultants"
  },
  {
      nom_du_site: "Banque africaine de développement",
      titre_offre: "EOI - Legal Consultancy on the SPV Creation for the Nigeria Fiber Forward project - PITD",
      descriptif_offre: "Individual Consultant",
      date_ouverture: "2024-12-16",
      date_cloture: "2024-12-24",
      lien_offre: "https://www.afdb.org/fr/about-us/careers/current-vacancies/consultants"
  },
  {
      nom_du_site: "Banque africaine de développement",
      titre_offre: "EOI - Technical Coordination and Results Tracking of the African Emergency Food Production Facility - AEFPF - AHAI",
      descriptif_offre: "Individual Consultant",
      date_ouverture: "2024-12-16",
      date_cloture: "2024-12-30",
      lien_offre: "https://www.afdb.org/fr/about-us/careers/current-vacancies/consultants"
  },
  {
      nom_du_site: "Banque africaine de développement",
      titre_offre: "EOI - Learning and Knowledge Sharing Consultant - SNDR",
      descriptif_offre: "Individual Consultant",
      date_ouverture: "2024-12-16",
      date_cloture: "2025-01-03",
      lien_offre: "https://www.afdb.org/fr/about-us/careers/current-vacancies/consultants"
  },
  {
      nom_du_site: "Banque africaine de développement",
      titre_offre: "EOI - Communications Consultant for the Africa Energy Sector Technical Assistance Program (AESTAP) - PESR",
      descriptif_offre: "Individual Consultant",
      date_ouverture: "2024-12-13",
      date_cloture: "2025-01-06",
      lien_offre: "https://www.afdb.org/fr/about-us/careers/current-vacancies/consultants"
  }
  ];
  
  getData() {
    return this.scrappedData;
  }

  constructor() { }
}
