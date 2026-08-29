export interface CommitteeSeed {
  id: string;
  code: string;
  name: string;
  agenda: string;
  level: string;
  guideUrl?: string;
}

export interface PortfolioSeed {
  id: string;
  committeeCode: string;
  country_name: string;
  status: 'available' | 'pending' | 'allotted';
}

export const committees: CommitteeSeed[] = [
  {
    id: 'comm_npa',
    code: 'NPA',
    name: 'National Policy Assembly',
    agenda: 'Navigating Governance Crises, Federal Reforms, and Internal Political Conflict',
    level: 'Flagship / Advanced',
    guideUrl: 'https://docs.google.com/document/d/1bdc2026_npa_background_guide/edit?usp=sharing'
  },
  {
    id: 'comm_gsc',
    code: 'GSC',
    name: 'Global Security Council',
    agenda: 'Escalating Geopolitical Tensions, Deterrence Architecture, and Peace Treaties',
    level: 'Flagship / Advanced',
    guideUrl: 'https://docs.google.com/document/d/1bdc2026_gsc_background_guide/edit?usp=sharing'
  },
  {
    id: 'comm_swr',
    code: 'SWR',
    name: 'Strategic War Room',
    agenda: 'High-Velocity Crisis Response: Border Escalation and Asymmetric Defense Emergencies',
    level: 'Continuous Crisis',
    guideUrl: 'https://docs.google.com/document/d/1bdc2026_swr_background_guide/edit?usp=sharing'
  },
  {
    id: 'comm_unga',
    code: 'UNGA',
    name: 'General Assembly (DISEC)',
    agenda: 'Geopolitical Ramifications of Autonomous Weapons and Artificial Intelligence in Warfare',
    level: 'Intermediate',
    guideUrl: 'https://docs.google.com/document/d/1bdc2026_unga_background_guide/edit?usp=sharing'
  },
  {
    id: 'comm_aippm',
    code: 'AIPPM',
    name: 'All India Political Parties Meet',
    agenda: 'Review of the Uniform Civil Code, Electoral Reforms, and Legislative Consensus',
    level: 'Advanced',
    guideUrl: 'https://docs.google.com/document/d/1bdc2026_aippm_background_guide/edit?usp=sharing'
  },
  {
    id: 'comm_ipc',
    code: 'IPC',
    name: 'International Press Corps',
    agenda: 'Real-time Diplomatic Reporting, Press Briefings, Exposés, and Editorial Scrutiny',
    level: 'All Levels',
    guideUrl: 'https://docs.google.com/document/d/1bdc2026_ipc_background_guide/edit?usp=sharing'
  },
];

export const rawPortfolios: { committeeCode: string; name: string; status: 'available' | 'pending' | 'allotted' }[] = [
  // ==========================================
  // 1. NATIONAL POLICY ASSEMBLY (NPA)
  // ==========================================
  { committeeCode: 'NPA', name: 'Prime Minister of India', status: 'available' },
  { committeeCode: 'NPA', name: 'Minister of Home Affairs', status: 'available' },
  { committeeCode: 'NPA', name: 'Minister of External Affairs', status: 'available' },
  { committeeCode: 'NPA', name: 'Minister of Finance & Corporate Affairs', status: 'available' },
  { committeeCode: 'NPA', name: 'Minister of Defence', status: 'available' },
  { committeeCode: 'NPA', name: 'Minister of Law and Justice', status: 'available' },
  { committeeCode: 'NPA', name: 'Minister of Commerce and Industry', status: 'available' },
  { committeeCode: 'NPA', name: 'Minister of Road Transport & Highways', status: 'available' },
  { committeeCode: 'NPA', name: 'Minister of Electronics & Information Technology', status: 'available' },
  { committeeCode: 'NPA', name: 'Minister of Power, New & Renewable Energy', status: 'available' },
  { committeeCode: 'NPA', name: 'Minister of Health & Family Welfare', status: 'available' },
  { committeeCode: 'NPA', name: 'Minister of Education', status: 'available' },
  { committeeCode: 'NPA', name: 'Leader of the Opposition (Lok Sabha)', status: 'available' },
  { committeeCode: 'NPA', name: 'Leader of the Opposition (Rajya Sabha)', status: 'available' },
  { committeeCode: 'NPA', name: 'National Security Advisor', status: 'available' },
  { committeeCode: 'NPA', name: 'Principal Secretary to Prime Minister', status: 'available' },
  { committeeCode: 'NPA', name: 'Chief Economic Advisor (CEA)', status: 'available' },
  { committeeCode: 'NPA', name: 'Governor, Reserve Bank of India', status: 'available' },
  { committeeCode: 'NPA', name: 'Vice Chairperson, NITI Aayog', status: 'available' },
  { committeeCode: 'NPA', name: 'Chief Minister of Uttar Pradesh', status: 'available' },
  { committeeCode: 'NPA', name: 'Chief Minister of Maharashtra', status: 'available' },
  { committeeCode: 'NPA', name: 'Chief Minister of Tamil Nadu', status: 'available' },
  { committeeCode: 'NPA', name: 'Chief Minister of West Bengal', status: 'available' },
  { committeeCode: 'NPA', name: 'Chief Minister of Karnataka', status: 'available' },
  { committeeCode: 'NPA', name: 'Chief Minister of Gujarat', status: 'available' },
  { committeeCode: 'NPA', name: 'Chief Minister of Punjab', status: 'available' },
  { committeeCode: 'NPA', name: 'Chief Minister of Assam', status: 'available' },
  { committeeCode: 'NPA', name: 'Chairperson, Law Commission of India', status: 'available' },

  // ==========================================
  // 2. GLOBAL SECURITY COUNCIL (GSC)
  // ==========================================
  { committeeCode: 'GSC', name: 'United States of America', status: 'available' },
  { committeeCode: 'GSC', name: 'People\'s Republic of China', status: 'available' },
  { committeeCode: 'GSC', name: 'Russian Federation', status: 'available' },
  { committeeCode: 'GSC', name: 'United Kingdom', status: 'available' },
  { committeeCode: 'GSC', name: 'Republic of France', status: 'available' },
  { committeeCode: 'GSC', name: 'Republic of India', status: 'available' },
  { committeeCode: 'GSC', name: 'State of Japan', status: 'available' },
  { committeeCode: 'GSC', name: 'Federal Republic of Germany', status: 'available' },
  { committeeCode: 'GSC', name: 'Federative Republic of Brazil', status: 'available' },
  { committeeCode: 'GSC', name: 'Republic of South Africa', status: 'available' },
  { committeeCode: 'GSC', name: 'Commonwealth of Australia', status: 'available' },
  { committeeCode: 'GSC', name: 'Kingdom of Saudi Arabia', status: 'available' },
  { committeeCode: 'GSC', name: 'United Arab Emirates', status: 'available' },
  { committeeCode: 'GSC', name: 'State of Israel', status: 'available' },
  { committeeCode: 'GSC', name: 'Islamic Republic of Iran', status: 'available' },
  { committeeCode: 'GSC', name: 'Republic of Turkey', status: 'available' },
  { committeeCode: 'GSC', name: 'Republic of Korea (South Korea)', status: 'available' },
  { committeeCode: 'GSC', name: 'Democratic People\'s Republic of Korea', status: 'available' },
  { committeeCode: 'GSC', name: 'Islamic Republic of Pakistan', status: 'available' },
  { committeeCode: 'GSC', name: 'Ukraine', status: 'available' },
  { committeeCode: 'GSC', name: 'Republic of Indonesia', status: 'available' },
  { committeeCode: 'GSC', name: 'Arab Republic of Egypt', status: 'available' },
  { committeeCode: 'GSC', name: 'Federal Republic of Nigeria', status: 'available' },
  { committeeCode: 'GSC', name: 'Republic of Singapore', status: 'available' },
  { committeeCode: 'GSC', name: 'Swiss Confederation', status: 'available' },
  { committeeCode: 'GSC', name: 'Kingdom of Sweden', status: 'available' },
  { committeeCode: 'GSC', name: 'Republic of Poland', status: 'available' },
  { committeeCode: 'GSC', name: 'State of Qatar', status: 'available' },

  // ==========================================
  // 3. STRATEGIC WAR ROOM (SWR)
  // ==========================================
  { committeeCode: 'SWR', name: 'Chief of Defence Staff (CDS)', status: 'available' },
  { committeeCode: 'SWR', name: 'Chief of the Army Staff (COAS)', status: 'available' },
  { committeeCode: 'SWR', name: 'Chief of the Naval Staff (CNS)', status: 'available' },
  { committeeCode: 'SWR', name: 'Chief of the Air Staff (CAS)', status: 'available' },
  { committeeCode: 'SWR', name: 'National Security Advisor (NSA)', status: 'available' },
  { committeeCode: 'SWR', name: 'Director, Intelligence Bureau (IB)', status: 'available' },
  { committeeCode: 'SWR', name: 'Secretary, Research & Analysis Wing (R&AW)', status: 'available' },
  { committeeCode: 'SWR', name: 'Chairman, Defence Research & Development Organisation (DRDO)', status: 'available' },
  { committeeCode: 'SWR', name: 'Director General, Defence Intelligence Agency (DIA)', status: 'available' },
  { committeeCode: 'SWR', name: 'Director General, National Technical Research Organisation (NTRO)', status: 'available' },
  { committeeCode: 'SWR', name: 'Director General, Indian Coast Guard', status: 'available' },
  { committeeCode: 'SWR', name: 'Commander-in-Chief, Strategic Forces Command (SFC)', status: 'available' },
  { committeeCode: 'SWR', name: 'Director General of Military Operations (DGMO)', status: 'available' },
  { committeeCode: 'SWR', name: 'Director General of Naval Operations (DGNO)', status: 'available' },
  { committeeCode: 'SWR', name: 'Director General of Air Operations (DGAO)', status: 'available' },
  { committeeCode: 'SWR', name: 'Director General, Border Security Force (BSF)', status: 'available' },
  { committeeCode: 'SWR', name: 'Director General, Indo-Tibetan Border Police (ITBP)', status: 'available' },
  { committeeCode: 'SWR', name: 'Foreign Secretary, MEA', status: 'available' },
  { committeeCode: 'SWR', name: 'Defence Secretary, MoD', status: 'available' },
  { committeeCode: 'SWR', name: 'Home Secretary, MHA', status: 'available' },
  { committeeCode: 'SWR', name: 'Chairman, Indian Space Research Organisation (ISRO)', status: 'available' },
  { committeeCode: 'SWR', name: 'Director General, CERT-In (Cyber Command)', status: 'available' },

  // ==========================================
  // 4. UNGA (DISEC)
  // ==========================================
  { committeeCode: 'UNGA', name: 'United States of America', status: 'available' },
  { committeeCode: 'UNGA', name: 'People\'s Republic of China', status: 'available' },
  { committeeCode: 'UNGA', name: 'Russian Federation', status: 'available' },
  { committeeCode: 'UNGA', name: 'Republic of India', status: 'available' },
  { committeeCode: 'UNGA', name: 'United Kingdom', status: 'available' },
  { committeeCode: 'UNGA', name: 'Republic of France', status: 'available' },
  { committeeCode: 'UNGA', name: 'Federal Republic of Germany', status: 'available' },
  { committeeCode: 'UNGA', name: 'State of Japan', status: 'available' },
  { committeeCode: 'UNGA', name: 'Canada', status: 'available' },
  { committeeCode: 'UNGA', name: 'Commonwealth of Australia', status: 'available' },
  { committeeCode: 'UNGA', name: 'State of Israel', status: 'available' },
  { committeeCode: 'UNGA', name: 'Ukraine', status: 'available' },
  { committeeCode: 'UNGA', name: 'Republic of Korea', status: 'available' },
  { committeeCode: 'UNGA', name: 'Federative Republic of Brazil', status: 'available' },
  { committeeCode: 'UNGA', name: 'Republic of South Africa', status: 'available' },
  { committeeCode: 'UNGA', name: 'Kingdom of Saudi Arabia', status: 'available' },
  { committeeCode: 'UNGA', name: 'United Arab Emirates', status: 'available' },
  { committeeCode: 'UNGA', name: 'Republic of Turkey', status: 'available' },
  { committeeCode: 'UNGA', name: 'Islamic Republic of Iran', status: 'available' },
  { committeeCode: 'UNGA', name: 'Islamic Republic of Pakistan', status: 'available' },
  { committeeCode: 'UNGA', name: 'Italian Republic', status: 'available' },
  { committeeCode: 'UNGA', name: 'Kingdom of Spain', status: 'available' },
  { committeeCode: 'UNGA', name: 'Kingdom of the Netherlands', status: 'available' },
  { committeeCode: 'UNGA', name: 'Kingdom of Sweden', status: 'available' },
  { committeeCode: 'UNGA', name: 'Kingdom of Norway', status: 'available' },
  { committeeCode: 'UNGA', name: 'Swiss Confederation', status: 'available' },
  { committeeCode: 'UNGA', name: 'Republic of Singapore', status: 'available' },
  { committeeCode: 'UNGA', name: 'Republic of Indonesia', status: 'available' },
  { committeeCode: 'UNGA', name: 'Malaysia', status: 'available' },
  { committeeCode: 'UNGA', name: 'Socialist Republic of Vietnam', status: 'available' },
  { committeeCode: 'UNGA', name: 'United Mexican States', status: 'available' },
  { committeeCode: 'UNGA', name: 'Argentine Republic', status: 'available' },
  { committeeCode: 'UNGA', name: 'Arab Republic of Egypt', status: 'available' },
  { committeeCode: 'UNGA', name: 'Federal Republic of Nigeria', status: 'available' },
  { committeeCode: 'UNGA', name: 'Republic of Kenya', status: 'available' },
  { committeeCode: 'UNGA', name: 'New Zealand', status: 'available' },
  { committeeCode: 'UNGA', name: 'Republic of Finland', status: 'available' },
  { committeeCode: 'UNGA', name: 'Republic of Poland', status: 'available' },
  { committeeCode: 'UNGA', name: 'Republic of Estonia', status: 'available' },
  { committeeCode: 'UNGA', name: 'Ireland', status: 'available' },

  // ==========================================
  // 5. ALL INDIA POLITICAL PARTIES MEET (AIPPM)
  // ==========================================
  { committeeCode: 'AIPPM', name: 'Prime Minister — Bharatiya Janata Party', status: 'available' },
  { committeeCode: 'AIPPM', name: 'Union Home Minister — Bharatiya Janata Party', status: 'available' },
  { committeeCode: 'AIPPM', name: 'National President — Bharatiya Janata Party', status: 'available' },
  { committeeCode: 'AIPPM', name: 'Senior National Spokesperson — BJP', status: 'available' },
  { committeeCode: 'AIPPM', name: 'Leader of Opposition (Lok Sabha) — INC', status: 'available' },
  { committeeCode: 'AIPPM', name: 'National President — Indian National Congress', status: 'available' },
  { committeeCode: 'AIPPM', name: 'Senior Parliamentary Floor Leader — INC', status: 'available' },
  { committeeCode: 'AIPPM', name: 'National General Secretary — All India Trinamool Congress', status: 'available' },
  { committeeCode: 'AIPPM', name: 'Parliamentary Floor Leader — Dravida Munnetra Kazhagam (DMK)', status: 'available' },
  { committeeCode: 'AIPPM', name: 'National Convener — Aam Aadmi Party (AAP)', status: 'available' },
  { committeeCode: 'AIPPM', name: 'National President — Samajwadi Party (SP)', status: 'available' },
  { committeeCode: 'AIPPM', name: 'Party Chief — Shiv Sena (UBT)', status: 'available' },
  { committeeCode: 'AIPPM', name: 'Senior Leader — Janata Dal (United)', status: 'available' },
  { committeeCode: 'AIPPM', name: 'President — Telugu Desam Party (TDP)', status: 'available' },
  { committeeCode: 'AIPPM', name: 'President — YSR Congress Party (YSRCP)', status: 'available' },
  { committeeCode: 'AIPPM', name: 'Working President — Bharat Rashtra Samithi (BRS)', status: 'available' },
  { committeeCode: 'AIPPM', name: 'National Leader — Rashtriya Janata Dal (RJD)', status: 'available' },
  { committeeCode: 'AIPPM', name: 'Politburo Member — Communist Party of India (Marxist)', status: 'available' },
  { committeeCode: 'AIPPM', name: 'National President — NCP (Sharadchandra Pawar)', status: 'available' },
  { committeeCode: 'AIPPM', name: 'Senior Leader — Biju Janata Dal (BJD)', status: 'available' },
  { committeeCode: 'AIPPM', name: 'President — AIMIM', status: 'available' },
  { committeeCode: 'AIPPM', name: 'President — Shiromani Akali Dal (SAD)', status: 'available' },
  { committeeCode: 'AIPPM', name: 'Vice President — Jammu & Kashmir National Conference', status: 'available' },
  { committeeCode: 'AIPPM', name: 'President — Jammu & Kashmir PDP', status: 'available' },

  // ==========================================
  // 6. INTERNATIONAL PRESS CORPS (IPC)
  // ==========================================
  { committeeCode: 'IPC', name: 'Chief Diplomatic Correspondent — Reuters', status: 'available' },
  { committeeCode: 'IPC', name: 'Senior Investigative Editor — Associated Press (AP)', status: 'available' },
  { committeeCode: 'IPC', name: 'Chief Geopolitical Analyst — BBC World News', status: 'available' },
  { committeeCode: 'IPC', name: 'Diplomatic Affairs Editor — The Hindu', status: 'available' },
  { committeeCode: 'IPC', name: 'Strategic Affairs Editor — The Indian Express', status: 'available' },
  { committeeCode: 'IPC', name: 'Senior International Correspondent — Al Jazeera English', status: 'available' },
  { committeeCode: 'IPC', name: 'Chief South Asia Bureau Chief — Bloomberg News', status: 'available' },
  { committeeCode: 'IPC', name: 'Lead Global Editor — Agence France-Presse (AFP)', status: 'available' },
  { committeeCode: 'IPC', name: 'Senior Political Correspondent — CNN International', status: 'available' },
  { committeeCode: 'IPC', name: 'Chief Strategic Columnist — The Wall Street Journal', status: 'available' },
  { committeeCode: 'IPC', name: 'Diplomatic Bureau Chief — ANI News', status: 'available' },
  { committeeCode: 'IPC', name: 'Senior Defense Analyst — TASS Russian News Agency', status: 'available' },
  { committeeCode: 'IPC', name: 'Lead Investigative Journalist — Le Monde', status: 'available' },
  { committeeCode: 'IPC', name: 'Strategic Columnist — The New York Times', status: 'available' },
];

export const formattedMatrix = rawPortfolios.map((p, index) => {
  const comm = committees.find(c => c.code === p.committeeCode) || {
    id: `comm_${p.committeeCode.toLowerCase()}`,
    code: p.committeeCode,
    name: p.committeeCode
  };

  return {
    id: `portfolio_${index + 1}`,
    country_name: p.name,
    status: p.status || 'available',
    committee_id: comm.id,
    committee: {
      id: comm.id,
      code: comm.code,
      name: comm.name
    },
    committees: {
      id: comm.id,
      code: comm.code,
      name: comm.name
    }
  };
});
