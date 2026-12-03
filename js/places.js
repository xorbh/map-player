// Named places, so scenarios can write  at: 'Panipat'  instead of coordinates.
// Each entry is [longitude, latitude] (east and north are positive). Add more as needed.
Atlas.addPlaces({
  // India
  'Delhi': [77.21, 28.61],
  'Mumbai': [72.88, 19.08],
  'Kolkata': [88.36, 22.57],
  'Chennai': [80.27, 13.08],
  'Bengaluru': [77.59, 12.97],
  'Hyderabad': [78.49, 17.39],
  'Ahmedabad': [72.57, 23.02],
  'Lucknow': [80.95, 26.85],
  'Patna': [85.14, 25.59],
  'Jaipur': [75.79, 26.91],
  'Bhopal': [77.41, 23.26],
  'Guwahati': [91.74, 26.14],
  'Srinagar': [74.80, 34.08],
  'Leh': [77.58, 34.15],
  'Kochi': [76.27, 9.93],
  'Kozhikode': [75.78, 11.26], // Calicut
  'Panaji': [73.83, 15.49], // Goa
  'Puducherry': [79.81, 11.94],
  'Tranquebar': [79.86, 11.03],
  'Kanyakumari': [77.54, 8.08],
  'Agra': [78.01, 27.18],
  'Fatehpur Sikri': [77.66, 27.09],
  'Varanasi': [83.00, 25.32],
  'Mirzapur': [82.57, 25.15],
  'Ayodhya': [82.20, 26.80],
  'Bodh Gaya': [84.99, 24.70],
  'Nalanda': [85.44, 25.14],
  'Lothal': [72.25, 22.52],
  'Panipat': [76.97, 29.39],
  'Karnal': [76.99, 29.69],
  'Khanwa': [77.53, 27.03],
  'Kannauj': [79.92, 27.05],
  'Raigad': [73.44, 18.23],
  'Ahmednagar': [74.74, 19.09],
  'Golconda': [78.40, 17.38],
  'Bijapur': [75.71, 16.83],
  'Plassey': [88.25, 23.80],
  'Gangotri': [78.94, 30.99],

  // Neighbours and Asia
  'Lahore': [74.35, 31.55],
  'Karachi': [67.01, 24.86],
  'Kabul': [69.17, 34.53],
  'Kathmandu': [85.32, 27.72],
  'Thimphu': [89.64, 27.47],
  'Dhaka': [90.41, 23.81],
  'Colombo': [79.86, 6.93],
  'Male': [73.51, 4.18],
  'Yangon': [96.16, 16.84],
  'Mount Everest': [86.93, 27.99],
  'Mount Kailash': [81.31, 31.07],
  'Lhasa': [91.11, 29.65],
  'Beijing': [116.40, 39.90],
  "Xi'an": [108.94, 34.34],
  'Tokyo': [139.69, 35.69],
  'Nara': [135.80, 34.69],
  'Singapore': [103.82, 1.35],
  'Jakarta': [106.85, -6.21],
  'Bangkok': [100.50, 13.76],
  'Angkor Wat': [103.87, 13.41],
  'Dubai': [55.27, 25.20],
  'Muscat': [58.41, 23.59],
  'Tehran': [51.39, 35.69],
  'Isfahan': [51.67, 32.65],
  'Qazvin': [50.00, 36.27], // Safavid capital in the 1540s
  'Umerkot': [69.73, 25.36],
  'Kandahar': [65.71, 31.61],
  'Mashhad': [59.61, 36.30],
  'Baghdad': [44.37, 33.31],
  'Samarkand': [66.96, 39.65],
  'Andijan': [72.34, 40.78], // Fergana valley, Babur's home
  'Istanbul': [28.98, 41.01],

  // Africa
  'Cairo': [31.24, 30.04],
  'Mombasa': [39.67, -4.04],
  'Zanzibar': [39.19, -6.16],
  'Nairobi': [36.82, -1.29],
  'Cape Town': [18.42, -33.92],
  'Durban': [31.03, -29.86],
  'Pietermaritzburg': [30.38, -29.60],
  'Port Louis': [57.50, -20.16],

  // Europe
  'Lisbon': [-9.14, 38.72],
  'London': [-0.13, 51.51],
  'Greenwich': [0.0, 51.48],
  'Paris': [2.35, 48.86],
  'Rome': [12.50, 41.90],
  'Moscow': [37.62, 55.76],

  // Americas, Oceania, Antarctica
  'New York': [-74.01, 40.71],
  'Port of Spain': [-61.51, 10.66],
  'Georgetown': [-58.16, 6.80],
  'Suva': [178.44, -18.14],
  'Sydney': [151.21, -33.87],
  'Maitri': [11.73, -70.77],
  'Bharati': [76.19, -69.41],

  // Label points for continents and oceans
  'Asia': [90, 47],
  'Africa': [18, 5],
  'Europe': [18, 52],
  'North America': [-100, 45],
  'South America': [-60, -12],
  'Australia': [134, -25],
  'Antarctica': [40, -80],
  'Pacific Ocean': [-145, 5],
  'Atlantic Ocean': [-38, 18],
  'Indian Ocean': [78, -22],
  'Southern Ocean': [-20, -60],
  'Arctic Ocean': [-150, 77],
});

// Places for the climate, rivers, ideas and Silk Road maps.
Atlas.addPlaces({
  // India: weather, rivers and history
  'Thiruvananthapuram': [76.94, 8.52],
  'Mawsynram': [91.58, 25.30], // among the wettest places on Earth
  'Cherrapunji': [91.73, 25.27],
  'Jaisalmer': [70.91, 26.92],
  'Bhuj': [69.67, 23.25],
  'Mandvi': [69.35, 22.83], // dhow-building port in Kutch
  'Dong': [97.40, 28.07], // Arunachal Pradesh: India's first sunrise
  'Lake Mansarovar': [81.45, 30.68],
  'Gaumukh': [79.08, 30.93], // the snout of the Gangotri glacier
  'Farakka': [87.93, 24.81],
  'Sundarbans': [89.20, 21.90],
  'Lumbini': [83.28, 27.47],
  'Sarnath': [83.03, 25.38],
  'Kushinagar': [83.89, 26.74],
  'Pataliputra': [85.14, 25.59], // today's Patna
  'Taxila': [72.83, 33.75],
  'Ujjain': [75.78, 23.18],
  'Bhinmal': [72.27, 25.00], // Brahmagupta's home town
  'Bharuch': [72.98, 21.71], // the ancient port of Barygaza
  'Muziris': [76.21, 10.16], // ancient port near today's Kochi
  'Mamallapuram': [80.19, 12.62],
  'Thanjavur': [79.14, 10.79],
  'Gangaikonda Cholapuram': [79.45, 11.21],
  'Nagapattinam': [79.84, 10.77],
  'Anuradhapura': [80.40, 8.31],
  'Namcha Barwa': [95.06, 29.63], // where the Brahmaputra makes its great bend

  // Asia
  'Kashgar': [75.99, 39.47],
  'Turpan': [89.19, 42.95],
  'Dunhuang': [94.66, 40.14],
  'Luoyang': [112.45, 34.62],
  'Bamiyan': [67.83, 34.82],
  'Balkh': [66.90, 36.76],
  'Merv': [62.19, 37.66],
  'Ctesiphon': [44.58, 33.09],
  'Antioch': [36.16, 36.20],
  'Seoul': [126.98, 37.57],
  'Gyeongju': [129.22, 35.84],
  'Borobudur': [110.20, -7.61],
  'Prambanan': [110.49, -7.75],
  'Ayutthaya': [100.57, 14.36],
  'Kedah': [100.40, 5.70], // Kadaram, the Bujang valley
  'Palembang': [104.75, -2.99],
  'Riyadh': [46.68, 24.71],
  'Doha': [51.53, 25.29],
  'Kuwait City': [47.98, 29.38],
  'Abu Dhabi': [54.37, 24.45],
  'Manama': [50.59, 26.23],
  'Jeddah': [39.17, 21.49],
  'Aden': [45.03, 12.79],

  // Africa, Europe, Americas, Pacific
  'Berenice': [35.48, 23.91], // Roman port on the Red Sea
  'Alexandria': [29.92, 31.20],
  'Béjaïa': [5.08, 36.75], // Bugia, where Fibonacci learned Indian numerals
  'Córdoba': [-4.78, 37.89],
  'Pisa': [10.40, 43.72],
  'Venice': [12.32, 45.44],
  'Mogadishu': [45.34, 2.05],
  'Mexico City': [-99.13, 19.43],
  'São Paulo': [-46.63, -23.55],
  'Kiritimati': [-157.40, 1.87], // Kiribati: the first place to reach a new day
  'Honolulu': [-157.86, 21.31],
});

// Places for the coffee map.
Atlas.addPlaces({
  'Bonga': [36.24, 7.27], // Kaffa, Ethiopia: wild coffee forests
  'Mocha': [43.25, 13.32], // al-Makha, Yemen: the old coffee port
  'Mecca': [39.83, 21.42],
  'Amsterdam': [4.90, 52.37],
  'Martinique': [-61.02, 14.64],
  'Belém': [-48.50, -1.46],
  'Baba Budangiri': [75.72, 13.42],
  'Chikkamagaluru': [75.77, 13.32],
  'Hassan': [76.10, 13.01],
  'Madikeri': [75.74, 12.42], // Kodagu (Coorg)
  'Kalpetta': [76.08, 11.61], // Wayanad
  'Ooty': [76.70, 11.41], // the Nilgiris
  'Yercaud': [78.21, 11.78], // the Shevaroy hills
  'Araku Valley': [82.87, 18.33],
  'Koraput': [82.71, 18.81],
  'Mangaluru': [74.86, 12.91],
  'Thalassery': [75.49, 11.75],
  'Kannur': [75.37, 11.87],
  'Kumbakonam': [79.39, 10.96],
  'Cape of Good Hope': [18.47, -34.36],
  'Hamburg': [9.99, 53.55],
  'Antwerp': [4.40, 51.22],
});

// Places for the beer map.
Atlas.addPlaces({
  'Uruk': [45.64, 31.32], // Sumer, in today's Iraq
  'Ur': [46.10, 30.96],
  'Giza': [31.13, 29.98],
  'Freising': [11.73, 48.40], // Weihenstephan
  'Munich': [11.58, 48.14],
  'Ingolstadt': [11.43, 48.77],
  'Plzeň': [13.38, 49.75], // Pilsen
  'Prague': [14.42, 50.08],
  'Vienna': [16.37, 48.21],
  'Berlin': [13.40, 52.52],
  'Copenhagen': [12.57, 55.68],
  'Kasauli': [76.96, 30.90],
  'Solan': [77.10, 30.91],
  'Shimla': [77.17, 31.10],
  'Mussoorie': [78.07, 30.46],
  'Murree': [73.39, 33.91],
  'Majuli': [94.21, 26.95], // Mising villages, Assam
  'Kohima': [94.11, 25.67],
  'Ranchi': [85.31, 23.34],
  'Gangtok': [88.61, 27.33],
  'Darjeeling': [88.26, 27.04],
  'Kaza': [78.07, 32.23], // Spiti
});

// Places shared by the India history maps (Marathas, freedom struggle, railways, states and others).
Atlas.addPlaces({
  'Raichur': [77.36, 16.20],
  'Hormuz': [56.46, 27.06], // island at the mouth of the Gulf
  'Gingee': [79.42, 12.25], // Jinji fort, Tamil Nadu
  'Pune': [73.86, 18.52],
  'Gwalior': [78.18, 26.22],
  'Vadodara': [73.18, 22.31], // Baroda
  'Nagpur': [79.09, 21.15],
  'Surat': [72.83, 21.17],
  'Kanpur': [80.33, 26.45],
  'Prayagraj': [81.85, 25.44], // Allahabad
  'Motihari': [84.92, 26.65], // Champaran, Bihar
  'Amritsar': [74.87, 31.63],
  'Imphal': [93.94, 24.82],
});
