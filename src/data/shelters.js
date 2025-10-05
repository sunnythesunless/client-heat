// Minimal demo dataset. In production, replace with DB/API results.
export const cityToShelters = {
  'New Delhi': [
    { id: 'del-1', name: 'Community Hall Shelter', address: 'Block A, Connaught Place', facilities: ['Water', 'Fan', 'Beds'], capacity: 'Available', lat: 28.6329, lng: 77.2195 },
    { id: 'del-2', name: 'School Auditorium Shelter', address: 'Karol Bagh', facilities: ['Water', 'AC'], capacity: 'Limited', lat: 28.6512, lng: 77.1907 },
    { id: 'del-3', name: 'Metro Cooling Center', address: 'Rajiv Chowk', facilities: ['Water', 'Fan'], capacity: 'Available', lat: 28.6328, lng: 77.2197 },
  ],
  'Mumbai': [
    { id: 'mum-1', name: 'BMC Hall Cooling Center', address: 'Fort', facilities: ['Water', 'AC'], capacity: 'Available', lat: 18.9318, lng: 72.8331 },
    { id: 'mum-2', name: 'Community Shelter', address: 'Dadar', facilities: ['Water', 'Fan', 'Beds'], capacity: 'Limited', lat: 19.0169, lng: 72.8443 },
  ],
  'Jaipur': [
    { id: 'jai-1', name: 'Cooling Shelter - MI Road', address: 'MI Road', facilities: ['Water', 'Fan'], capacity: 'Available', lat: 26.9157, lng: 75.8133 },
    { id: 'jai-2', name: 'Govt School Shelter', address: 'Bani Park', facilities: ['Water', 'AC'], capacity: 'Limited', lat: 26.9367, lng: 75.7969 },
  ],
  'Bengaluru': [
    { id: 'blr-1', name: 'BBMP Cooling Center', address: 'MG Road', facilities: ['Water', 'Fan'], capacity: 'Available', lat: 12.9756, lng: 77.6033 },
  ],
  'Hyderabad': [
    { id: 'hyd-1', name: 'GHMC Cooling Shelter', address: 'Abids', facilities: ['Water', 'Fan', 'Beds'], capacity: 'Available', lat: 17.3940, lng: 78.4738 },
  ],
  'Chennai': [
    { id: 'che-1', name: 'Corporation Cooling Center', address: 'T Nagar', facilities: ['Water', 'AC'], capacity: 'Limited', lat: 13.0418, lng: 80.2337 },
  ],
  'Kolkata': [
    { id: 'kol-1', name: 'KMC Cooling Shelter', address: 'Esplanade', facilities: ['Water', 'Fan'], capacity: 'Available', lat: 22.5675, lng: 88.3476 },
  ],
  'Dehradun': [
    { id: 'dun-1', name: 'Community Cooling Center', address: 'Rajpur Road', facilities: ['Water', 'Fan', 'Beds'], capacity: 'Available', lat: 30.3376, lng: 78.0487 },
    { id: 'dun-2', name: 'Municipal Shelter', address: 'ISBT Area', facilities: ['Water', 'AC'], capacity: 'Limited', lat: 30.2821, lng: 78.0247 },
  ],
  'Haridwar': [
    { id: 'hrd-1', name: 'Community Cooling Center', address: 'Har Ki Pauri Area', facilities: ['Water', 'Fan', 'Beds'], capacity: 'Available', lat: 29.9479, lng: 78.1602 },
    { id: 'hrd-2', name: 'Municipal Shelter', address: 'Jwalapur', facilities: ['Water', 'AC'], capacity: 'Limited', lat: 29.9262, lng: 78.1217 },
  ],
}

export const allShelters = Object.entries(cityToShelters).flatMap(([city, list]) => list.map((s) => ({ ...s, city })))


