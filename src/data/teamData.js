import { wingsData } from './aarnaData';

// Read-only helper pulling existing real member names, bios, and photo URLs
// from wingsData WITHOUT modifying src/data/aarnaData.js or any other page.
const getWing = (id) => wingsData.find((w) => w.id === id);

const fromWingLead = (wingId, overrideRole, seqId, overrideBio) => {
  const w = getWing(wingId);
  const p = w?.lead;
  return {
    id: seqId,
    name: p?.name || '',
    role: overrideRole,
    photoUrl: p?.img || '',
    bio: overrideBio || p?.bio || '',
    legacyPhotoKey: p ? `id-photo-${wingId}-lead` : null,
  };
};

const fromWingCoLead = (wingId, overrideRole, seqId, overrideBio) => {
  const w = getWing(wingId);
  const p = w?.coLead;
  return {
    id: seqId,
    name: p?.name || '',
    role: overrideRole,
    photoUrl: p?.img || '',
    bio: overrideBio || p?.bio || '',
    legacyPhotoKey: p ? `id-photo-${wingId}-colead` : null,
  };
};

const fromWingMember = (wingId, memberIdx, overrideRole, seqId) => {
  const w = getWing(wingId);
  const p = w?.members?.[memberIdx];
  return {
    id: seqId,
    name: p?.name || '',
    role: overrideRole,
    photoUrl: p?.img || '',
    bio: p?.role ? `${p.role} in the ${w.name}.` : `Member of the ${w?.name || 'AARNA'} wing.`,
    legacyPhotoKey: null,
  };
};

const emptySlot = (seqId, role, bio = '') => ({
  id: seqId,
  name: '',
  role,
  photoUrl: '',
  bio,
  legacyPhotoKey: null,
});

// 10 Sections • 46 Members Total (#001 – #046)
// Headcounts: 1 + 3 + 6 + 6 + 5 + 4 + 6 + 6 + 4 + 5 = 46
// Drop real names and photo URLs into any slot below (empty photoUrl renders a clean silhouette frame).
export const teamSectionsData = [
  {
    id: 'faculty',
    num: '00',
    eyebrow: '00 // CLUB ADVISOR',
    title: 'Faculty Coordinator',
    filterLabel: 'Faculty Coordinator',
    subtitle: '',
    rightLinkLabel: 'FACULTY',
    rightLinkType: 'faculty',
    portfolioId: null,
    singleCentered: true,
    members: [
      emptySlot(
        'MEMBER #001',
        'Faculty Coordinator',
        'Guides AARNA’s vision, campus initiatives, and student-led creative studio mentorship.'
      ),
    ],
  },
  {
    id: 'core',
    num: '01',
    eyebrow: '01 // CLUB LEADERSHIP',
    title: 'Core Team',
    filterLabel: 'Core Team',
    subtitle: '3 members',
    rightLinkLabel: 'PORTFOLIO',
    rightLinkType: 'portfolio',
    portfolioId: 'core',
    members: [
      fromWingLead(
        'core',
        'Chairperson',
        'MEMBER #002',
        'Leads AARNA’s overall vision, cross-wing collaboration, and studio culture.'
      ),
      fromWingCoLead(
        'core',
        'Vice Chairperson',
        'MEMBER #003',
        'Drives club operations, onboarding, and wing-wide creative initiatives.'
      ),
      fromWingMember('core', 0, 'Secretary', 'MEMBER #004'),
    ],
  },
  {
    id: 'design',
    num: '02',
    eyebrow: '02 // PORTFOLIO WING',
    title: 'Designing Team',
    filterLabel: 'Designing',
    subtitle: '1 Lead, 1 Co-Lead, 4 OC Members',
    rightLinkLabel: 'PORTFOLIO',
    rightLinkType: 'portfolio',
    portfolioId: 'design',
    members: [
      fromWingLead('design', 'Designing Lead', 'MEMBER #005'),
      fromWingCoLead('design', 'Designing Co-Lead', 'MEMBER #006'),
      fromWingMember('design', 0, 'OC Member', 'MEMBER #007'),
      fromWingMember('design', 1, 'OC Member', 'MEMBER #008'),
      fromWingMember('design', 2, 'OC Member', 'MEMBER #009'),
      fromWingMember('design', 3, 'OC Member', 'MEMBER #010'),
    ],
  },
  {
    id: 'documentation',
    num: '03',
    eyebrow: '03 // PORTFOLIO WING',
    title: 'Documentation Team',
    filterLabel: 'Documentation',
    subtitle: '1 Lead, 1 Co-Lead, 4 OC Members',
    rightLinkLabel: 'PORTFOLIO',
    rightLinkType: 'portfolio',
    portfolioId: 'documentation',
    members: [
      fromWingLead('documentation', 'Documentation Lead', 'MEMBER #011'),
      fromWingCoLead('documentation', 'Documentation Co-Lead', 'MEMBER #012'),
      fromWingMember('documentation', 0, 'OC Member', 'MEMBER #013'),
      fromWingMember('documentation', 1, 'OC Member', 'MEMBER #014'),
      fromWingMember('documentation', 2, 'OC Member', 'MEMBER #015'),
      fromWingMember('documentation', 3, 'OC Member', 'MEMBER #016'),
    ],
  },
  {
    id: 'smp',
    num: '04',
    eyebrow: '04 // PORTFOLIO WING',
    title: 'SMP Team',
    filterLabel: 'SMP',
    subtitle: '1 Lead, 1 Co-Lead, 3 OC Members',
    rightLinkLabel: 'PORTFOLIO',
    rightLinkType: 'portfolio',
    portfolioId: 'smp',
    members: [
      fromWingLead('smp', 'SMP Lead', 'MEMBER #017'),
      fromWingCoLead('smp', 'SMP Co-Lead', 'MEMBER #018'),
      fromWingMember('smp', 0, 'OC Member', 'MEMBER #019'),
      fromWingMember('smp', 1, 'OC Member', 'MEMBER #020'),
      fromWingMember('smp', 2, 'OC Member', 'MEMBER #021'),
    ],
  },
  {
    id: 'sponsorship',
    num: '05',
    eyebrow: '05 // PORTFOLIO WING',
    title: 'Sponsorship Team',
    filterLabel: 'Sponsorship',
    subtitle: '1 Lead, 1 Co-Lead, 2 OC Members',
    rightLinkLabel: 'PORTFOLIO',
    rightLinkType: 'portfolio',
    portfolioId: null,
    members: [
      emptySlot(
        'MEMBER #022',
        'Sponsorship Lead',
        'Leads sponsor outreach, brand partnerships, and funding initiatives for AARNA.'
      ),
      emptySlot(
        'MEMBER #023',
        'Sponsorship Co-Lead',
        'Supports sponsorship decks, partner relations, and event collaborations.'
      ),
      emptySlot('MEMBER #024', 'OC Member', 'Organizing committee member in the Sponsorship Team.'),
      emptySlot('MEMBER #025', 'OC Member', 'Organizing committee member in the Sponsorship Team.'),
    ],
  },
  {
    id: 'hospitality',
    num: '06',
    eyebrow: '06 // PORTFOLIO WING',
    title: 'Hospitality Team',
    filterLabel: 'Hospitality',
    subtitle: '1 Lead, 1 Co-Lead, 4 OC Members',
    rightLinkLabel: 'PORTFOLIO',
    rightLinkType: 'portfolio',
    portfolioId: 'hospitality',
    members: [
      fromWingLead('hospitality', 'Hospitality Lead', 'MEMBER #026'),
      fromWingCoLead('hospitality', 'Hospitality Co-Lead', 'MEMBER #027'),
      fromWingMember('hospitality', 0, 'OC Member', 'MEMBER #028'),
      fromWingMember('hospitality', 1, 'OC Member', 'MEMBER #029'),
      fromWingMember('hospitality', 2, 'OC Member', 'MEMBER #030'),
      fromWingMember('hospitality', 3, 'OC Member', 'MEMBER #031'),
    ],
  },
  {
    id: 'marketing',
    num: '07',
    eyebrow: '07 // PORTFOLIO WING',
    title: 'Marketing Team',
    filterLabel: 'Marketing',
    subtitle: '1 Lead, 1 Co-Lead, 4 OC Members',
    rightLinkLabel: 'PORTFOLIO',
    rightLinkType: 'portfolio',
    portfolioId: 'marketing',
    members: [
      fromWingLead('marketing', 'Marketing Lead', 'MEMBER #032'),
      fromWingCoLead('marketing', 'Marketing Co-Lead', 'MEMBER #033'),
      fromWingMember('marketing', 0, 'OC Member', 'MEMBER #034'),
      fromWingMember('marketing', 1, 'OC Member', 'MEMBER #035'),
      fromWingMember('marketing', 2, 'OC Member', 'MEMBER #036'),
      fromWingMember('marketing', 3, 'OC Member', 'MEMBER #037'),
    ],
  },
  {
    id: 'production',
    num: '08',
    eyebrow: '08 // PORTFOLIO WING',
    title: 'Production Team',
    filterLabel: 'Production',
    subtitle: '1 Lead, 1 Co-Lead, 2 OC Members',
    rightLinkLabel: 'PORTFOLIO',
    rightLinkType: 'portfolio',
    portfolioId: 'production',
    members: [
      fromWingLead('production', 'Production Lead', 'MEMBER #038'),
      fromWingCoLead('production', 'Production Co-Lead', 'MEMBER #039'),
      fromWingMember('production', 0, 'OC Member', 'MEMBER #040'),
      fromWingMember('production', 1, 'OC Member', 'MEMBER #041'),
    ],
  },
  {
    id: 'technical',
    num: '09',
    eyebrow: '09 // PORTFOLIO WING',
    title: 'Technical Team',
    filterLabel: 'Technical',
    subtitle: '1 Lead, 1 Co-Lead, 3 OC Members',
    rightLinkLabel: 'PORTFOLIO',
    rightLinkType: 'portfolio',
    portfolioId: 'technical',
    members: [
      fromWingLead('technical', 'Technical Lead', 'MEMBER #042'),
      fromWingCoLead('technical', 'Technical Co-Lead', 'MEMBER #043'),
      fromWingMember('technical', 0, 'OC Member', 'MEMBER #044'),
      fromWingMember('technical', 1, 'OC Member', 'MEMBER #045'),
      fromWingMember('technical', 2, 'OC Member', 'MEMBER #046'),
    ],
  },
];

export const teamFilterOptions = [
  { id: 'All', label: `All (${teamSectionsData.length})` },
  ...teamSectionsData.map((s) => ({ id: s.id, label: s.filterLabel })),
];

export const totalTeamMembers = teamSectionsData.reduce(
  (sum, s) => sum + s.members.length,
  0
);
