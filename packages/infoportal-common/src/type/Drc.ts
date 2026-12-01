import {Obj, seq} from '@axanc/ts-utils'

import {OblastName} from '../location/index.js'

export enum DrcOffice {
  Barvinkove = 'Barvinkove',
  Chernihiv = 'Chernihiv',
  Chernivtsi = 'Chernivtsi',
  Dnipro = 'Dnipro',
  Ichna = 'Ichna',
  Ivankiv = 'Ivankiv',
  Kharkiv = 'Kharkiv',
  Kherson = 'Kherson',
  Kyiv = 'Kyiv',
  Lviv = 'Lviv',
  Mykolaiv = 'Mykolaiv',
  Poltava = 'Poltava',
  Sloviansk = 'Sloviansk',
  Sumy = 'Sumy',
  Zaporizhzhya = 'Zaporizhzhya',
}

export enum DrcOperatingOffice {
  Barvinkove = 'Barvinkove',
  Dnipro = 'Dnipro',
  Kharkiv = 'Kharkiv',
  Kyiv = 'Kyiv',
  Mykolaiv = 'Mykolaiv',
  Sloviansk = 'Sloviansk',
  Sumy = 'Sumy',
}

export const oblastByDrcOffice: Record<DrcOffice, OblastName> = {
  Barvinkove: 'Donetska',
  Chernihiv: 'Chernihivska',
  Chernivtsi: 'Chernihivska',
  Dnipro: 'Dnipropetrovska',
  Ichna: 'Chernihivska',
  Ivankiv: 'Ivano-Frankivska',
  Kharkiv: 'Kharkivska',
  Kherson: 'Khersonska',
  Kyiv: 'Kyivska',
  Lviv: 'Lvivska',
  Mykolaiv: 'Mykolaivska',
  Poltava: 'Poltavska',
  Sloviansk: 'Donetska',
  Sumy: 'Sumska',
  Zaporizhzhya: 'Zaporizka',
}

export const drcOffices = Obj.values(DrcOffice)

export enum DrcSector {
  DrcSector = 'DrcSector',
  EORE = 'EORE',
  Education = 'Education',
  Evacuations = 'Evacuations',
  FoodSecurity = 'FoodSecurity',
  GBV = 'GBV',
  GeneralProtection = 'GeneralProtection',
  ChildProtection = 'Child Protection',
  Health = 'Health',
  Legal = 'Legal',
  Livelihoods = 'Livelihoods',
  MPCA = 'MPCA',
  NFI = 'NFI',
  Nutrition = 'Nutrition',
  PSS = 'PSS',
  Shelter = 'Shelter',
  VA = 'VA',
  WaSH = 'WaSH',
}

export enum DrcProgram {
  ACE = 'Commemorative/Community Event',
  AwarenessRaisingSession = 'Awareness Raising Session',
  CapacityBuilding = 'CapacityBuilding',
  CaseManagement = 'CaseManagement',
  CashForEducation = 'CashForEducation',
  CashForFuel = 'CashForFuel',
  CashForRent = 'CashForRent',
  CashForRepair = 'CashForRepair',
  CashForUtilities = 'CashForUtilities',
  CDS = 'Community Dialogues Session',
  CommunityLevelPm = 'CommunityLevelPm',
  Counselling = 'Counselling',
  DignityKits = 'DignityKits',
  ESK = 'ESK',
  FGD = 'FGD',
  FRA = 'Focused Recreational Activity',
  GBV = 'GBV',
  HygieneKit = 'HygieneKit',
  InfantWinterClothing = 'InfantWinterClothing',
  IPA = 'IPA [general]',
  IPAForElderly = 'IPA [for elderly]',
  IPAC4P = 'IPA [C4P referred from UCT]',
  Legal = 'Legal',
  LegalAid = 'LegalAid',
  LegalAssistanceCivil = 'Legal Assistance: civil',
  LegalAssistanceCivilDocs = 'Legal Assistance: civil with docs',
  LegalAssistanceHlp = 'Legal Assistance: HLP',
  LegalAssistanceHlpDocs = 'Legal Assistance: HLP with docs',
  LegalCounselling = 'Legal Counselling',
  LET = 'PSS Layer 2 Recreational Activity',
  MHPSSActivities = 'MHPSS Activities',
  MPCA = 'MPCA',
  MSME = 'MSME',
  NFI = 'NFI',
  Observation = 'Observation',
  P2P = 'Peer To Peer Training',
  PFA = 'Psychological First Aid',
  PGS = 'Psychosocial Group Session',
  PIS = 'Psychosocial Individual Session',
  PSO = 'PSS: Other',
  PSS = 'PSS',
  ProtectionMonitoring = 'Protection Monitoring',
  ProtectionAccompaniment = 'Protection Accompaniment',
  Referral = 'Referral',
  RSA = 'Recreational/Social Activity',
  SectoralCashForAgriculture = 'Sectoral Cash For Agriculture',
  SectoralCashForAnimalFeed = 'Sectoral Cash For AnimalFeed',
  SectoralCashForAnimalShelterRepair = 'Sectoral Cash For Animal Shelter Repair',
  SectoralCashMixed = 'Sectoral Cash (Mixed)',
  ShelterRepair = 'Shelter Repair',
  ShelterCommonSpacesRepair = 'Shelter Common Spaces Repair',
  TIA = 'TIA',
  VET = 'VET',
  WGSS = 'WGSS',
}

export class DrcSectorHelper {
  private static readonly byProgram: Record<DrcProgram, DrcSector[]> = {
    [DrcProgram.ACE]: [DrcSector.PSS],
    [DrcProgram.AwarenessRaisingSession]: [DrcSector.GeneralProtection, DrcSector.GBV, DrcSector.Legal], //	# of individuals reached with awareness-raising activities and GBV-life-saving information
    CapacityBuilding: [DrcSector.GBV], //	# of non-GBV service providers trained on GBV prevention, risk mitigation and referrals that meet GBViE minimum standards
    CaseManagement: [DrcSector.GBV], //	# of individuals reached with humanitarian cash and voucher assistance for GBV case management and
    CashForEducation: [DrcSector.Education],
    CashForFuel: [DrcSector.Shelter],
    CashForRent: [DrcSector.Shelter],
    CashForRepair: [DrcSector.Shelter],
    CashForUtilities: [DrcSector.Shelter],
    [DrcProgram.CDS]: [DrcSector.PSS],
    CommunityLevelPm: [DrcSector.GeneralProtection],
    Counselling: [DrcSector.GeneralProtection],
    DignityKits: [DrcSector.GBV], //	# of women and girls at risk who received dignity kits
    ESK: [DrcSector.Shelter],
    FGD: [DrcSector.GeneralProtection],
    [DrcProgram.FRA]: [DrcSector.PSS],
    GBV: [DrcSector.GBV],
    HygieneKit: [DrcSector.NFI],
    InfantWinterClothing: [DrcSector.NFI],
    [DrcProgram.IPA]: [DrcSector.GeneralProtection],
    [DrcProgram.IPAForElderly]: [DrcSector.GeneralProtection],
    [DrcProgram.IPAC4P]: [DrcSector.GeneralProtection],
    Legal: [DrcSector.GeneralProtection],
    LegalAid: [DrcSector.GBV], //	# of individuals at risk supported with GBV specialized legal assistance and counseling
    [DrcProgram.LegalAssistanceCivil]: [DrcSector.Legal],
    [DrcProgram.LegalAssistanceCivilDocs]: [DrcSector.Legal],
    [DrcProgram.LegalAssistanceHlp]: [DrcSector.Legal],
    [DrcProgram.LegalAssistanceHlpDocs]: [DrcSector.Legal],
    [DrcProgram.LegalCounselling]: [DrcSector.Legal],
    [DrcProgram.LET]: [DrcSector.PSS],
    [DrcProgram.MHPSSActivities]: [DrcSector.PSS],
    MPCA: [DrcSector.MPCA],
    MSME: [DrcSector.Livelihoods],
    NFI: [DrcSector.NFI],
    Observation: [DrcSector.GeneralProtection],
    PSS: [DrcSector.GeneralProtection],
    [DrcProgram.P2P]: [DrcSector.PSS],
    [DrcProgram.ProtectionAccompaniment]: [DrcSector.GeneralProtection],
    [DrcProgram.ProtectionMonitoring]: [DrcSector.GeneralProtection],
    [DrcProgram.PSO]: [DrcSector.PSS],
    [DrcProgram.PFA]: [DrcSector.PSS],
    [DrcProgram.PGS]: [DrcSector.PSS],
    [DrcProgram.PIS]: [DrcSector.PSS],
    Referral: [DrcSector.GeneralProtection],
    [DrcProgram.RSA]: [DrcSector.PSS],
    [DrcProgram.SectoralCashForAgriculture]: [DrcSector.Livelihoods],
    [DrcProgram.SectoralCashForAnimalFeed]: [DrcSector.Livelihoods],
    [DrcProgram.SectoralCashForAnimalShelterRepair]: [DrcSector.Livelihoods],
    [DrcProgram.SectoralCashMixed]: [DrcSector.Livelihoods],
    [DrcProgram.ShelterRepair]: [DrcSector.Shelter],
    [DrcProgram.ShelterCommonSpacesRepair]: [DrcSector.Shelter],
    TIA: [DrcSector.VA],
    VET: [DrcSector.Livelihoods],
    WGSS: [DrcSector.GBV], //	# of women and girls who received recreational and livelihood skills including vocational education sessions in women and girls safe spaces
    //	# of operational women and girls\' safe spaces
    // CapacityBuilding: DrcSector.GBV,	//	# of GBV service providers trained on GBV prevention and response that meet GBViE minimum standards
  } as const

  private static readonly autoValidatedActivity = new Set([
    DrcProgram.NFI,
    DrcProgram.HygieneKit,
    DrcProgram.ESK,
    DrcProgram.InfantWinterClothing,
  ])
  static readonly isAutoValidatedActivity = (_: DrcProgram) => DrcSectorHelper.autoValidatedActivity.has(_)

  static readonly findFirstByProgram = (p: DrcProgram): DrcSector => {
    // @ts-ignore
    return DrcSectorHelper.byProgram[p][0]
  }
}

export type DrcOfficeShort =
  | 'BRV'
  | 'CEJ'
  | 'DNK'
  | 'HRK'
  | 'KYV'
  | 'LWO'
  | 'NLV'
  | 'UMY'
  // legacy offices:
  | 'Chernivtsi'
  | 'Ichna'
  | 'Ivankiv'
  | 'Kherson'
  | 'Poltava'
  | 'Sloviansk'
  | 'Zaporizhzhya'

export const drcOfficeShort: Record<DrcOffice, DrcOfficeShort> = {
  [DrcOffice.Barvinkove]: 'BRV',
  [DrcOffice.Chernihiv]: 'CEJ',
  [DrcOffice.Chernivtsi]: 'Chernivtsi',
  [DrcOffice.Dnipro]: 'DNK',
  [DrcOffice.Ichna]: 'Ichna',
  [DrcOffice.Ivankiv]: 'Ivankiv',
  [DrcOffice.Kharkiv]: 'HRK',
  [DrcOffice.Kherson]: 'Kherson',
  [DrcOffice.Kyiv]: 'KYV',
  [DrcOffice.Lviv]: 'LWO',
  [DrcOffice.Mykolaiv]: 'NLV',
  [DrcOffice.Poltava]: 'Poltava',
  [DrcOffice.Sloviansk]: 'Sloviansk',
  [DrcOffice.Sumy]: 'UMY',
  [DrcOffice.Zaporizhzhya]: 'Zaporizhzhya',
}

export enum DrcDonor {
  AugustinusFonden = 'AugustinusFonden',
  BHA = 'BHA',
  DANI = 'DANI',
  DMFA = 'DMFA',
  DUT = 'DUT',
  ECHO = 'ECHO',
  EUIC = 'EUIC',
  FCDO = 'FCDO',
  FINM = 'FINM',
  FREM = 'FREM',
  GFFO = 'GFFO',
  HGBF = 'HGBF',
  HoffmansAndHusmans = 'HoffmansAndHusmans',
  MOFA = 'MOFA',
  NORAD = 'NORAD',
  NovoNordisk = 'NovoNordisk',
  OKF = 'OKF',
  PFRU = 'PFRU',
  PMKA = 'PMKA',
  PMRA = 'PMRA',
  PSPU = 'PSPU',
  PoolFunds = 'PoolFunds',
  SDC = 'SDC',
  SDCS = 'SDCS',
  SIDA = 'SIDA',
  UHF = 'UHF',
  UNHC = 'UNHC',
  'Villum Fundation' = 'Villum Fundation',
  WRA = 'WRA',
  // extra options out of sorted list:
  Other = 'Other',
  None = 'None',
}

export const drcDonorTranlate: Record<DrcDonor, string> = {
  AugustinusFonden: 'Augustinus Fonden',
  BHA: 'BHA',
  DANI: 'Danida',
  DMFA: 'DMFA',
  DUT: 'DUT',
  ECHO: 'ECHO',
  EUIC: 'EUIC',
  FCDO: 'FCDO',
  FINM: 'FINM',
  FREM: 'FREM',
  GFFO: 'GFFO',
  HGBF: 'Howard G. Buffett Fund',
  HoffmansAndHusmans: 'Hoffmans & Husmans',
  MOFA: 'MOFA',
  NORAD: 'Norwegian Agency for Development Cooperation',
  NovoNordisk: 'Novo Nordisk',
  OKF: 'OKF',
  PFRU: 'PFRU',
  PMKA: 'PMKA',
  PMRA: 'PMRA',
  PSPU: 'PSPU',
  PoolFunds: 'Pooled Funds',
  SDC: 'SDC',
  SDCS: 'SDCS',
  SIDA: 'SIDA',
  UHF: 'UHF',
  UNHC: 'UNHC',
  'Villum Fundation': 'Villum Fundation',
  WRA: 'US Office of Weapons Removal and Abatement',
  // extra options out of sorted list:
  Other: 'Other',
  None: 'None',
}

export enum DrcProject {
  'SIDA 518-570A' = 'SIDA 518-570A',
  'UKR-000xxx DANIDA' = 'UKR-000xxx DANIDA',
  // sorted part starts here:
  'UKR-000226 SDC' = 'UKR-000226 SDC',
  'UKR-000230 PM WRA' = 'UKR-000230 PM WRA',
  'UKR-000231 PM WKA' = 'UKR-000231 PM WKA',
  'UKR-000247 FCDO' = 'UKR-000247 FCDO',
  'UKR-000249 Finnish MFA' = 'UKR-000249 Finnish MFA',
  'UKR-000255 EU IcSP' = 'UKR-000255 EU IcSP',
  'UKR-000267 DANIDA' = 'UKR-000267 DANIDA',
  'UKR-000269 ECHO1' = 'UKR-000269 ECHO1',
  'UKR-000270 Pooled Funds Old (MPCA)' = 'UKR-000270 Pooled Funds Old (MPCA)',
  'UKR-000270 Pooled Funds' = 'UKR-000270 Pooled Funds',
  'UKR-000274 Novo-Nordilsk' = 'UKR-000274 Novo-Nordilsk',
  'UKR-000276 UHF3' = 'UKR-000276 UHF3',
  'UKR-000284 BHA' = 'UKR-000284 BHA',
  'UKR-000285 FCDO' = 'UKR-000285 FCDO',
  'UKR-000286 DMFA' = 'UKR-000286 DMFA',
  'UKR-000290 SDC Shelter' = 'UKR-000290 SDC Shelter',
  'UKR-000291_292 UNHCR' = 'UKR-000291_292 UNHCR',
  'UKR-000293 French MFA' = 'UKR-000293 French MFA',
  'UKR-000294 Dutch I' = 'UKR-000294 Dutch I',
  'UKR-000298 Novo-Nordisk' = 'UKR-000298 Novo-Nordisk',
  'UKR-000301 DANISH MoFA' = 'UKR-000301 DANISH MoFA',
  'UKR-000304 PSPU' = 'UKR-000304 PSPU',
  'UKR-000306 DUTCH' = 'UKR-000306 Dutch II',
  'UKR-000306 Dutch II' = 'UKR-000306 Dutch II',
  'UKR-000308 UNHCR' = 'UKR-000308 UNHCR',
  'UKR-000309 OKF' = 'UKR-000309 OKF',
  'UKR-000314 UHF4' = 'UKR-000314 UHF4',
  'UKR-000316 UHF5' = 'UKR-000316 UHF5',
  'UKR-000322 ECHO2' = 'UKR-000322 ECHO2',
  'UKR-000323 PFRU' = 'UKR-000323 PFRU',
  'UKR-000329 SIDA H2R' = 'UKR-000329 SIDA H2R',
  'UKR-000330 SDC2' = 'UKR-000330 SDC2',
  'UKR-000331 GFFO' = 'UKR-000331 GFFO',
  'UKR-000336 UHF6' = 'UKR-000336 UHF6',
  'UKR-000340 Augustinus Fonden' = 'UKR-000340 Augustinus Fonden',
  'UKR-000341 Hoffmans & Husmans' = 'UKR-000341 Hoffmans & Husmans',
  'UKR-000342 Pooled Funds' = 'UKR-000342 Pooled Funds',
  'UKR-000345 BHA2' = 'UKR-000345 BHA2',
  'UKR-000347 DANIDA' = 'UKR-000347 DANIDA',
  'UKR-000348 BHA3' = 'UKR-000348 BHA3',
  'UKR-000350 SIDA' = 'UKR-000350 SIDA',
  'UKR-000352 UHF7' = 'UKR-000352 UHF7',
  'UKR-000355 DMFA Mykolaiv' = 'UKR-000355 Danish MFA',
  'UKR-000355 Danish MFA' = 'UKR-000355 Danish MFA',
  'UKR-000360 Novo-Nordisk' = 'UKR-000360 Novo-Nordisk',
  'UKR-000363 UHF VIII' = 'UKR-000363 UHF8',
  'UKR-000363 UHF8' = 'UKR-000363 UHF8',
  'UKR-000370 SIDA' = 'UKR-000370 SIDA',
  // @deprecated wrong code 371, it should be 372
  'UKR-000371 ECHO3' = 'UKR-000371 ECHO3',
  'UKR-000372 ECHO3' = 'UKR-000372 ECHO3',
  // workaround for Individual Legal Aid form
  'UKR-000372 ECHO' = 'UKR-000372 ECHO3',
  'UKR-000373 Novo-Nordilsk' = 'UKR-000373 Novo-Nordilsk',
  'UKR-000378 Danish MFA' = 'UKR-000378 Danish MFA',
  'UKR-000380 DANIDA' = 'UKR-000380 DANIDA',
  'UKR-000385 Pooled Funds' = 'UKR-000385 Pooled Funds',
  'UKR-000386 Pooled Funds' = 'UKR-000386 Pooled Funds',
  'UKR-000387 WRA' = 'UKR-000387 WRA',
  'UKR-000388 BHA' = 'UKR-000388 BHA',
  'UKR-000390 UHF9' = 'UKR-000390 UHF9',
  'UKR-000396 Danish MFA' = 'UKR-000396 Danish MFA',
  'UKR-000397 GFFO' = 'UKR-000397 GFFO',
  'UKR-000398 SDC' = 'UKR-000398 SDC',
  'UKR-000399 SDC3' = 'UKR-000399 SDC3',
  'UKR-000418 SIDA' = 'UKR-000418 SIDA',
  'UKR-000419 DANIDA' = 'UKR-000419 DANIDA',
  'UKR-000420 HGBF' = 'UKR-000420 HGBF',
  'UKR-000423 ECHO' = 'UKR-000423 ECHO4',
  'UKR-000423 ECHO4' = 'UKR-000423 ECHO4',
  'UKR-000424 Dutch MFA' = 'UKR-000424 Dutch MFA',
  'UKR-000426 SDC' = 'UKR-000426 SDC',
  'UKR-000431 Pooled Funds' = 'UKR-000431 Pooled Funds',
  'UKR-000441 UHF10' = 'UKR-000441 UHF10',
  'UKR-000441 UHF11' = 'UKR-000441 UHF11',
  'UKR-000457 DMFA' = 'UKR-000457 DMFA',
  'UKR-000459 DANIDA' = 'UKR-000459 DANIDA',
  'UKR-000461 UHF' = 'UKR-000461 UHF',
  'UKR-000462 ECHO' = 'UKR-000462 ECHO',
  'UKR-000464 Villum Fundation' = 'UKR-000464 Villum Fundation',
  'UKR-000467 NORAD' = 'UKR-000467 NORAD',
  'UKR-000475 UHF' = 'UKR-000475 UHF',
  'UKR-000477 UHF' = 'UKR-000477 UHF',
  'UKR-000484 UHF' = 'UKR-000484 UHF',
  // extra options out of sorted list:
  'Other' = 'Other',
  'None' = 'None',
}

export const allProjects = Obj.values(DrcProject)

export class DrcProjectHelper {
  static readonly list = Obj.keys(DrcProject)

  static readonly donorByProject: Record<DrcProject, DrcDonor> = {
    'SIDA 518-570A': DrcDonor.SIDA,
    'UKR-000xxx DANIDA': DrcDonor.DANI,
    // sorted list starts here:
    'UKR-000226 SDC': DrcDonor.SDC,
    'UKR-000230 PM WRA': DrcDonor.PMRA,
    'UKR-000231 PM WKA': DrcDonor.PMKA,
    'UKR-000247 FCDO': DrcDonor.FCDO,
    'UKR-000249 Finnish MFA': DrcDonor.FINM,
    'UKR-000255 EU IcSP': DrcDonor.EUIC,
    'UKR-000267 DANIDA': DrcDonor.DANI,
    'UKR-000269 ECHO1': DrcDonor.ECHO,
    'UKR-000270 Pooled Funds Old (MPCA)': DrcDonor.PoolFunds,
    'UKR-000270 Pooled Funds': DrcDonor.PoolFunds,
    'UKR-000274 Novo-Nordilsk': DrcDonor.NovoNordisk,
    'UKR-000276 UHF3': DrcDonor.UHF,
    'UKR-000284 BHA': DrcDonor.BHA,
    'UKR-000285 FCDO': DrcDonor.FCDO,
    'UKR-000286 DMFA': DrcDonor.DMFA,
    'UKR-000290 SDC Shelter': DrcDonor.SDCS,
    'UKR-000291_292 UNHCR': DrcDonor.UNHC,
    'UKR-000293 French MFA': DrcDonor.FREM,
    'UKR-000294 Dutch I': DrcDonor.DUT,
    'UKR-000298 Novo-Nordisk': DrcDonor.NovoNordisk,
    'UKR-000301 DANISH MoFA': DrcDonor.MOFA,
    'UKR-000304 PSPU': DrcDonor.PSPU,
    'UKR-000306 Dutch II': DrcDonor.DUT,
    'UKR-000308 UNHCR': DrcDonor.UNHC,
    'UKR-000309 OKF': DrcDonor.OKF,
    'UKR-000314 UHF4': DrcDonor.UHF,
    'UKR-000316 UHF5': DrcDonor.UHF,
    'UKR-000322 ECHO2': DrcDonor.ECHO,
    'UKR-000323 PFRU': DrcDonor.PFRU,
    'UKR-000329 SIDA H2R': DrcDonor.SIDA,
    'UKR-000330 SDC2': DrcDonor.SDC,
    'UKR-000331 GFFO': DrcDonor.GFFO,
    'UKR-000336 UHF6': DrcDonor.UHF,
    'UKR-000340 Augustinus Fonden': DrcDonor.AugustinusFonden,
    'UKR-000341 Hoffmans & Husmans': DrcDonor.HoffmansAndHusmans,
    'UKR-000342 Pooled Funds': DrcDonor.PoolFunds,
    'UKR-000345 BHA2': DrcDonor.BHA,
    'UKR-000347 DANIDA': DrcDonor.DANI,
    'UKR-000348 BHA3': DrcDonor.BHA,
    'UKR-000350 SIDA': DrcDonor.SIDA,
    'UKR-000352 UHF7': DrcDonor.UHF,
    'UKR-000355 Danish MFA': DrcDonor.DMFA,
    'UKR-000360 Novo-Nordisk': DrcDonor.NovoNordisk,
    'UKR-000363 UHF8': DrcDonor.UHF,
    'UKR-000370 SIDA': DrcDonor.SIDA,
    'UKR-000371 ECHO3': DrcDonor.ECHO,
    'UKR-000372 ECHO3': DrcDonor.ECHO,
    'UKR-000373 Novo-Nordilsk': DrcDonor.NovoNordisk,
    'UKR-000378 Danish MFA': DrcDonor.DMFA,
    'UKR-000380 DANIDA': DrcDonor.DANI,
    'UKR-000385 Pooled Funds': DrcDonor.PoolFunds,
    'UKR-000386 Pooled Funds': DrcDonor.PoolFunds,
    [DrcProject['UKR-000387 WRA']]: DrcDonor.WRA,
    'UKR-000388 BHA': DrcDonor.BHA,
    'UKR-000390 UHF9': DrcDonor.UHF,
    'UKR-000396 Danish MFA': DrcDonor.DMFA,
    'UKR-000397 GFFO': DrcDonor.GFFO,
    'UKR-000398 SDC': DrcDonor.SDC,
    'UKR-000399 SDC3': DrcDonor.SDC,
    'UKR-000418 SIDA': DrcDonor.SIDA,
    'UKR-000419 DANIDA': DrcDonor.DANI,
    'UKR-000420 HGBF': DrcDonor.HGBF,
    'UKR-000423 ECHO4': DrcDonor.ECHO,
    'UKR-000424 Dutch MFA': DrcDonor.DUT,
    'UKR-000426 SDC': DrcDonor.SDC,
    'UKR-000431 Pooled Funds': DrcDonor.PoolFunds,
    'UKR-000441 UHF10': DrcDonor.UHF,
    'UKR-000441 UHF11': DrcDonor.UHF,
    'UKR-000457 DMFA': DrcDonor.DMFA,
    'UKR-000459 DANIDA': DrcDonor.DANI,
    'UKR-000461 UHF': DrcDonor.UHF,
    'UKR-000462 ECHO': DrcDonor.ECHO,
    'UKR-000464 Villum Fundation': DrcDonor['Villum Fundation'],
    'UKR-000467 NORAD': DrcDonor['NORAD'],
    'UKR-000475 UHF': DrcDonor['UHF'],
    'UKR-000477 UHF': DrcDonor['UHF'],
    'UKR-000484 UHF': DrcDonor['UHF'],
    // extra options out of sorted list:
    Other: DrcDonor.Other,
    None: DrcDonor.None,
  }

  static readonly projectByDonor: Record<DrcDonor, DrcProject[]> = Obj.mapValues(
    seq(Obj.entries(DrcProjectHelper.donorByProject)).groupBy((_) => _[1]),
    (group) => group.map((_) => _[0]).get(),
  )

  static readonly extractCode = (str?: string): string | undefined => {
    if (!str) return undefined

    let match = str.match(/UKR.?(000\d\d\d)/i)
    if (match) return match[1]

    match = str.match(/(\d{3,})/)
    if (match) return `000${match[1]}`

    return undefined
  }

  static readonly searchCode = (value?: string): string | undefined => {
    if (value) return value.match(/(000)?(\d\d\d)/)?.[2]
  }

  static readonly search = (str?: string): DrcProject | undefined => {
    return DrcProjectHelper.searchByCode(DrcProjectHelper.extractCode(str))
  }

  static readonly searchByCode = (code?: string): DrcProject | undefined => {
    if (code) return Obj.values(DrcProject).find((_) => _.includes(code))
  }

  static readonly budgetByProject: Partial<Record<DrcProject, number>> = {
    [DrcProject['UKR-000269 ECHO1']]: 3000000,
    [DrcProject['UKR-000284 BHA']]: 57000000,
    [DrcProject['UKR-000322 ECHO2']]: 10243523, //.13, // 9423057.51 EURO from PIP
    [DrcProject['UKR-000345 BHA2']]: 10080572.0,
  }
}

export type DrcJob = string

export enum AssistanceModality {
  Cash = 'Cash',
  InKind = 'InKind',
  Voucher = 'Voucher',
  Combination = 'Combination',
}
