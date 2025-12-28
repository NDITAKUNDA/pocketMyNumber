import { CountryCodeData } from "../core/CountryCodeData.js";

export class CountrySelector {
  constructor(onCountryChange) {
    this.onCountryChange = onCountryChange;
    this.selectedCountry = CountryCodeData.getDefaultCountry();
    this.dropdown = null;
    this.button = null;

    this.setupUI();
  }

  setupUI() {
    this.button = document.getElementById("countrySelector");
    this.dropdown = document.getElementById("countryDropdown");

    if (!this.button || !this.dropdown) {
      console.error("Country selector elements not found");
      return;
    }

    this.populateDropdown();

    this.button.addEventListener("click", (e) => {
      e.stopPropagation();
      this.dropdown.classList.toggle("hidden");
    });

    document.addEventListener("click", () => {
      this.dropdown.classList.add("hidden");
    });

    this.setCountry(this.selectedCountry);
  }

  populateDropdown() {
    this.dropdown.innerHTML = "";

    CountryCodeData.countries.forEach((country) => {
      const option = document.createElement("div");
      option.className =
        "px-3 py-2 hover:bg-gray-700 cursor-pointer flex items-center gap-2 text-sm transition-colors text-white";
      option.innerHTML = `
                <span class="text-lg">${country.flag}</span>
                <span class="flex-1">${country.name}</span>
                <span class="text-gray-400 font-semibold">${country.code}</span>
            `;

      option.addEventListener("click", (e) => {
        e.stopPropagation();
        this.setCountry(country);
        this.dropdown.classList.add("hidden");
      });

      this.dropdown.appendChild(option);
    });
  }

  setCountry(country) {
    this.selectedCountry = country;

    this.button.innerHTML = `
            <span class="text-lg">${country.flag}</span>
            <span>${country.name}</span>
            <span class="text-gray-600 text-xs">${country.code}</span>
            <svg class="w-4 h-4 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
            </svg>
        `;

    if (this.onCountryChange) {
      this.onCountryChange(country);
    }
  }

  getSelectedCountry() {
    return this.selectedCountry;
  }
}
