export const CountryCodeData = {
  countries: [
    {
      name: "Zimbabwe",
      code: "+263",
      flag: "🇿🇼",
      digitCount: 9,
      format: (digits) => {
        let formatted = "+263 ";
        for (let i = 0; i < 2; i++) {
          formatted += i < digits.length ? digits[i] : "_";
        }
        formatted += " ";
        for (let i = 2; i < 5; i++) {
          formatted += i < digits.length ? digits[i] : "_";
        }
        formatted += "-";
        for (let i = 5; i < 9; i++) {
          formatted += i < digits.length ? digits[i] : "_";
        }
        return formatted;
      },
      placeholder: "+263 __ ___-____",
    },
    {
      name: "United States",
      code: "+1",
      flag: "🇺🇸",
      digitCount: 10,
      format: (digits) => {
        let formatted = "+1 (";
        for (let i = 0; i < 3; i++) {
          formatted += i < digits.length ? digits[i] : "_";
        }
        formatted += ") ";
        for (let i = 3; i < 6; i++) {
          formatted += i < digits.length ? digits[i] : "_";
        }
        formatted += "-";
        for (let i = 6; i < 10; i++) {
          formatted += i < digits.length ? digits[i] : "_";
        }
        return formatted;
      },
      placeholder: "+1 (___) ___-____",
    },
    {
      name: "United Kingdom",
      code: "+44",
      flag: "🇬🇧",
      digitCount: 10,
      format: (digits) => {
        let formatted = "+44 ";
        for (let i = 0; i < 4; i++) {
          formatted += i < digits.length ? digits[i] : "_";
        }
        formatted += " ";
        for (let i = 4; i < 7; i++) {
          formatted += i < digits.length ? digits[i] : "_";
        }
        formatted += " ";
        for (let i = 7; i < 10; i++) {
          formatted += i < digits.length ? digits[i] : "_";
        }
        return formatted;
      },
      placeholder: "+44 ____ ___ ___",
    },
    {
      name: "South Africa",
      code: "+27",
      flag: "🇿🇦",
      digitCount: 9,
      format: (digits) => {
        let formatted = "+27 ";
        for (let i = 0; i < 2; i++) {
          formatted += i < digits.length ? digits[i] : "_";
        }
        formatted += " ";
        for (let i = 2; i < 5; i++) {
          formatted += i < digits.length ? digits[i] : "_";
        }
        formatted += " ";
        for (let i = 5; i < 9; i++) {
          formatted += i < digits.length ? digits[i] : "_";
        }
        return formatted;
      },
      placeholder: "+27 __ ___ ____",
    },
    {
      name: "Kenya",
      code: "+254",
      flag: "🇰🇪",
      digitCount: 9,
      format: (digits) => {
        let formatted = "+254 ";
        for (let i = 0; i < 3; i++) {
          formatted += i < digits.length ? digits[i] : "_";
        }
        formatted += " ";
        for (let i = 3; i < 6; i++) {
          formatted += i < digits.length ? digits[i] : "_";
        }
        formatted += " ";
        for (let i = 6; i < 9; i++) {
          formatted += i < digits.length ? digits[i] : "_";
        }
        return formatted;
      },
      placeholder: "+254 ___ ___ ___",
    },
    {
      name: "Nigeria",
      code: "+234",
      flag: "🇳🇬",
      digitCount: 10,
      format: (digits) => {
        let formatted = "+234 ";
        for (let i = 0; i < 3; i++) {
          formatted += i < digits.length ? digits[i] : "_";
        }
        formatted += " ";
        for (let i = 3; i < 6; i++) {
          formatted += i < digits.length ? digits[i] : "_";
        }
        formatted += " ";
        for (let i = 6; i < 10; i++) {
          formatted += i < digits.length ? digits[i] : "_";
        }
        return formatted;
      },
      placeholder: "+234 ___ ___ ____",
    },
    {
      name: "India",
      code: "+91",
      flag: "🇮🇳",
      digitCount: 10,
      format: (digits) => {
        let formatted = "+91 ";
        for (let i = 0; i < 5; i++) {
          formatted += i < digits.length ? digits[i] : "_";
        }
        formatted += " ";
        for (let i = 5; i < 10; i++) {
          formatted += i < digits.length ? digits[i] : "_";
        }
        return formatted;
      },
      placeholder: "+91 _____ _____",
    },
    {
      name: "Australia",
      code: "+61",
      flag: "🇦🇺",
      digitCount: 9,
      format: (digits) => {
        let formatted = "+61 ";
        for (let i = 0; i < 3; i++) {
          formatted += i < digits.length ? digits[i] : "_";
        }
        formatted += " ";
        for (let i = 3; i < 6; i++) {
          formatted += i < digits.length ? digits[i] : "_";
        }
        formatted += " ";
        for (let i = 6; i < 9; i++) {
          formatted += i < digits.length ? digits[i] : "_";
        }
        return formatted;
      },
      placeholder: "+61 ___ ___ ___",
    },
  ],

  getCountryByCode(code) {
    return this.countries.find((c) => c.code === code);
  },

  getCountryByName(name) {
    return this.countries.find((c) => c.name === name);
  },

  getDefaultCountry() {
    return this.countries[0];
  },
};
