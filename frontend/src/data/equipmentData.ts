export type EquipmentStatus =
  | 'Operational'
  | 'Under Maintenance'
  | 'Service'
  | 'Being Phased Out'
  | 'Retired'

export type EquipmentTypeGroup = 'Weapons' | 'Vehicles' | 'Support'

export interface EquipmentItem {
  id: string
  name: string
  serial: string
  manufacturer: string
  origin: string
  typeGroup: EquipmentTypeGroup
  category: string
  type: string
  status: EquipmentStatus
  inductionDate: string
  resumeDate?: string
  assignedUnit: string
  location: string
  description: string
  image: string
}

export const equipmentSeed: EquipmentItem[] = [
  {
    id: 'ARJUN-2025-001',
    name: 'Arjun MBT',
    serial: 'ARJUN-2025-001',
    manufacturer: 'DRDO',
    origin: 'India',
    typeGroup: 'Vehicles',
    category: 'Main Battle Tanks',
    type: 'Armour',
    status: 'Operational',
    inductionDate: '2025-02-12',
    assignedUnit: 'Rajput Regiments',
    location: 'Rajasthan Sector',
    description:
      'Indigenous Indian main battle tank with advanced composite armor, 120mm rifle gun and state-of-the-art FCS.',
    image: '/assets/Arjun MBT.jpg',
  },
  {
    id: 'T90B-IND-302',
    name: 'T-90 Bhishma',
    serial: 'T90B-IND-302',
    manufacturer: 'Uralvagonzavod (India Licensed)',
    origin: 'Russia/India',
    typeGroup: 'Vehicles',
    category: 'Main Battle Tanks',
    type: 'Armour',
    status: 'Under Maintenance',
    inductionDate: '2025-03-15',
    resumeDate: '2025-09-01',
    assignedUnit: 'Gorkha Regiment',
    location: 'Pune, Maharashtra',
    description:
      'Upgunned and Indianized T-90 platform with enhanced ERA, desert cooling and battlefield management integration.',
    image: '/assets/T-90 Bhishma.jpg',
  },
  {
    id: 'BMP2-IFV-789',
    name: 'BMP-2 Sarath',
    serial: 'BMP2-IFV-789',
    manufacturer: 'Ordnance Factory Medak',
    origin: 'India',
    typeGroup: 'Vehicles',
    category: 'APCs / IFVs',
    type: 'Infantry Vehicle',
    status: 'Operational',
    inductionDate: '2024-11-21',
    assignedUnit: 'Assam Rifles',
    location: 'Imphal, Manipur',
    description:
      'Tracked infantry combat vehicle with amphibious capability, 30mm cannon and Konkurs ATGM launcher.',
    image: '/assets/BMP-2 Sarath.jpg',
  },
  {
    id: 'NAMICA-001',
    name: 'NAMICA',
    serial: 'NAMICA-001',
    manufacturer: 'Bharat Dynamics Limited',
    origin: 'India',
    typeGroup: 'Vehicles',
    category: 'APCs / IFVs',
    type: 'Missile Carrier',
    status: 'Operational',
    inductionDate: '2024-08-09',
    assignedUnit: 'Rashtriya Rifles',
    location: 'Kupwara, J&K',
    description:
      'Nag Missile Carrier with third-generation ATGM, thermal sights and hunter-killer capability.',
    image: '/assets/NAMICA.jpg',
  },
  {
    id: 'PINAKA-0078',
    name: 'Pinaka MBRL',
    serial: 'PINAKA-0078',
    manufacturer: 'DRDO / L&T',
    origin: 'India',
    typeGroup: 'Support',
    category: 'Missile Platforms',
    type: 'Rocket Launcher',
    status: 'Under Maintenance',
    inductionDate: '2025-01-10',
    resumeDate: '2025-12-12',
    assignedUnit: '45 Armored Regiment',
    location: 'Jabalpur Workshops',
    description:
      '72 rocket multi-barrel launcher, 45 km range with Area Denial Munition kit.',
    image: '/assets/Pinaka MBRL.png',
  },
  {
    id: 'PINAKA-0079',
    name: 'Pinaka MBRL Mk-II',
    serial: 'PINAKA-0079',
    manufacturer: 'DRDO / Tata Advanced',
    origin: 'India',
    typeGroup: 'Support',
    category: 'Missile Platforms',
    type: 'Rocket Launcher',
    status: 'Operational',
    inductionDate: '2025-03-28',
    assignedUnit: 'Cobra',
    location: 'Ladakh',
    description:
      'Extended range Pinaka with guided rockets and centralized fire-control cabin.',
    image: '/assets/Pinaka MBRL.png',
  },
  {
    id: 'S400-2025-045',
    name: 'S-400 Triumf',
    serial: 'S400-2025-045',
    manufacturer: 'Almaz-Antey (India Service)',
    origin: 'Russia/India',
    typeGroup: 'Support',
    category: 'Missile Platforms',
    type: 'Long Range Air Defence',
    status: 'Operational',
    inductionDate: '2025-04-18',
    assignedUnit: 'Air Defence Command',
    location: 'Ambala AFS, Haryana',
    description:
      'Mobile surface-to-air missile system capable of tracking 300+ targets with layered interceptor loadout.',
    image: '/assets/S-4002.jpg',
  },
  {
    id: 'AK203-005',
    name: 'AK-203',
    serial: 'AK203-005',
    manufacturer: 'Indo-Russian Rifles Pvt. Ltd.',
    origin: 'India',
    typeGroup: 'Weapons',
    category: 'Infantry Weapons',
    type: 'Assault Rifle',
    status: 'Under Maintenance',
    inductionDate: '2025-07-12',
    resumeDate: '2025-07-28',
    assignedUnit: 'Rashtriya Rifles',
    location: 'Awantipora, J&K',
    description:
      '7.62 x 39mm assault rifle replacing legacy INSAS fleet, compatible with UBGL.',
    image: '/assets/AK-203 (Replacing INSAS, Indo-Russian).jpg',
  },
  {
    id: 'AK47-007',
    name: 'AK-47',
    serial: 'AK47-007',
    manufacturer: 'OFB Trichy',
    origin: 'India',
    typeGroup: 'Weapons',
    category: 'Infantry Weapons',
    type: 'Assault Rifle',
    status: 'Under Maintenance',
    inductionDate: '2025-07-01',
    assignedUnit: 'CRPF',
    location: 'Nagpur, Maharashtra',
    description:
      'Legacy Kalashnikov platform, currently undergoing refurbishment and accuracy upgrade.',
    image: '/assets/AK-47.jpg',
  },
  {
    id: 'INSAS-2025-021',
    name: 'INSAS Rifle',
    serial: 'INSAS-2025-021',
    manufacturer: 'Ishapore Rifle Factory',
    origin: 'India',
    typeGroup: 'Weapons',
    category: 'Infantry Weapons',
    type: 'Rifle',
    status: 'Being Phased Out',
    inductionDate: '2023-06-11',
    assignedUnit: 'Rajput Regiments',
    location: 'Jodhpur, Rajasthan',
    description:
      '5.56x45mm rifle, gradually being replaced by AK-203 across front-line units.',
    image: '/assets/INSAS Rifle (Indian Small Arms System).jpg',
  },
  {
    id: 'INSAS-LMG-010',
    name: 'INSAS LMG',
    serial: 'INSAS-LMG-010',
    manufacturer: 'Ishapore Rifle Factory',
    origin: 'India',
    typeGroup: 'Weapons',
    category: 'Infantry Weapons',
    type: 'Light Machine Gun',
    status: 'Retired',
    inductionDate: '2018-02-22',
    assignedUnit: 'Gorkha Regiment',
    location: 'Ambala, Haryana',
    description: 'Squad automatic weapon now retired from active service.',
    image: '/assets/INSAS LMG (being phased out).jpg',
  },
  {
    id: 'GREN-MMHG-001',
    name: 'Multi-Mode Hand Grenade (MMHG)',
    serial: 'MMHG-001',
    manufacturer: 'Economic Explosives Ltd.',
    origin: 'India',
    typeGroup: 'Weapons',
    category: 'Hand Grenades & Launchers',
    type: 'Hand Grenade',
    status: 'Operational',
    inductionDate: '2024-10-11',
    assignedUnit: 'Para SF',
    location: 'Agra, Uttar Pradesh',
    description:
      'Dual-mode grenade with modular sleeve for defensive/offensive profiles.',
    image: '/assets/Multi-Mode Hand Grenade (MMHG).jpg',
  },
  {
    id: 'ARV-1969-005',
    name: 'Armored Recovery Vehicle (ARV)',
    serial: 'ARV-1969-005',
    manufacturer: 'BEML',
    origin: 'India',
    typeGroup: 'Support',
    category: 'Engineering & Logistics',
    type: 'Recovery Vehicle',
    status: 'Under Maintenance',
    inductionDate: '2022-04-03',
    assignedUnit: 'Engineering Corps',
    location: 'Delhi Cantonment',
    description:
      'Tracked platform for battlefield recovery with heavy winch and crane assembly.',
    image: '/assets/Armored Recovery Vehicle (ARV).jpg',
  },
  {
    id: 'APC9-009',
    name: 'B&T APC9',
    serial: 'APC9-009',
    manufacturer: 'Brugger & Thomet',
    origin: 'Switzerland',
    typeGroup: 'Weapons',
    category: 'Special Forces',
    type: 'Submachine Gun',
    status: 'Operational',
    inductionDate: '2025-05-01',
    assignedUnit: 'NSG Commando',
    location: 'Manesar, Haryana',
    description: '9mm SMG for CQB missions with suppressor-ready barrel.',
    image: '/assets/Brugger & Thomet APC9.jpg',
  },
  {
    id: 'GLOCK17-004',
    name: 'Glock 17',
    serial: 'GLOCK17-004',
    manufacturer: 'Glock GmbH',
    origin: 'Austria',
    typeGroup: 'Weapons',
    category: 'Sidearms',
    type: 'Pistol',
    status: 'Operational',
    inductionDate: '2024-04-15',
    assignedUnit: 'NSG Commando',
    location: 'New Delhi',
    description: 'Polymer framed pistol used by elite units for VIP security.',
    image: '/assets/Glock 17.jpg',
  },
]

export const indianUnits = [
  'Para SF',
  'Rashtriya Rifles',
  'Border Security Forces (BSF)',
  'Assam Rifles',
  'Gorkha Regiment',
  'Rajput Regiments',
  'NSG Commando',
  'CRPF',
  'Marcos',
  'Cobra',
]

export const maintenanceTips = [
  {
    title: 'Predictive diagnostics enabled',
    detail: '3 vehicles flagged for drivetrain vibration anomalies.',
  },
  {
    title: 'Spare parts in transit',
    detail: 'Hydraulic kits for ARV and barrel liners for T-90 dispatched.',
  },
  {
    title: 'Calibration due',
    detail: 'Ballistic computers for Pinaka battery scheduled on 28 Jul.',
  },
]

export const activityFeed = [
  {
    timestamp: '2025-07-01',
    text: 'T-90 Bhishma moved to Under Maintenance',
  },
  {
    timestamp: '2025-06-28',
    text: 'Arjun MBT became Operational',
  },
  {
    timestamp: '2025-06-20',
    text: 'INSAS LMG retired from active service',
  },
  {
    timestamp: '2025-06-15',
    text: 'AK-203 lot accepted for Rashtriya Rifles',
  },
]

type UnitIntel = {
  theater: string
  motto: string
  role: string
  crest?: string
}

export const unitIntel: Record<string, UnitIntel> = {
  'Para SF': {
    theater: 'Northern & Eastern Commands',
    motto: 'मान या मृत्यु (Balidaan)',
    role: 'Special Operations / Direct Action',
    crest: '/assets/PARA SF2.jpg',
  },
  'Rashtriya Rifles': {
    theater: 'Jammu & Kashmir',
    motto: 'Dridhta aur Virta',
    role: 'Counter-insurgency grid',
    crest: '/assets/rashtriyarifles.jpg',
  },
  'Border Security Forces (BSF)': {
    theater: 'Western & Eastern Borders',
    motto: 'जीवन पर्यन्त कर्तव्य',
    role: 'Border guarding & anti-infiltration',
    crest: '/assets/BSF2.jpg',
  },
  'Assam Rifles': {
    theater: 'North East Frontier',
    motto: 'Sentinels of the North East',
    role: 'COIN & border management',
    crest: '/assets/Assam_Rifles2.jpg',
  },
  'Gorkha Regiment': {
    theater: 'High altitude deployments',
    motto: 'कायम रहो',
    role: 'Infantry / mountain warfare',
    crest: '/assets/Gorkha (1).jpg',
  },
  'Rajput Regiments': {
    theater: 'Western Desert',
    motto: 'Sarvatra Vijay',
    role: 'Mechanised Infantry / Armour',
    crest: '/assets/Rajput.jpg',
  },
  'NSG Commando': {
    theater: 'Pan India',
    motto: 'सर्वत्र सर्वोत्तम सुरक्षा',
    role: 'Counter terror & HRT',
    crest: '/assets/NSG.jpg',
  },
  CRPF: {
    theater: 'Internal Security Grid',
    motto: 'Service and Loyalty',
    role: 'Counter insurgency / Law & Order',
    crest: '/assets/CRPF.jpg',
  },
  Marcos: {
    theater: 'Indian Ocean Region',
    motto: 'The Few The Fearless',
    role: 'Maritime special operations',
    crest: '/assets/marcos.jpg',
  },
  Cobra: {
    theater: 'Central & Eastern India',
    motto: 'Killer Elite',
    role: 'Jungle warfare / Anti-Naxal ops',
    crest: '/assets/COBRA.png',
  },
}

