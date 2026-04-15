// Per-force category definitions
export const forceCategoryConfig = {
  army: [
    { value: 'commissioned', label: 'Commissioned Officers', color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/20', badge: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30' },
    { value: 'jco',          label: 'JCO',                   color: 'text-blue-400',   bg: 'bg-blue-500/10 border-blue-500/20',     badge: 'bg-blue-500/20 text-blue-300 border-blue-500/30' },
    { value: 'nco',          label: 'NCO',                   color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/20', badge: 'bg-purple-500/20 text-purple-300 border-purple-500/30' },
    { value: 'other',        label: 'Other Ranks',           color: 'text-gray-400',   bg: 'bg-gray-500/10 border-gray-500/20',     badge: 'bg-gray-500/20 text-gray-300 border-gray-500/30' },
  ],
  navy: [
    { value: 'commissioned', label: 'Commissioned Officers', color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/20', badge: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30' },
    { value: 'cpo',          label: 'CPO',                   color: 'text-blue-400',   bg: 'bg-blue-500/10 border-blue-500/20',     badge: 'bg-blue-500/20 text-blue-300 border-blue-500/30' },
    { value: 'nco',          label: 'NCO',                   color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/20', badge: 'bg-purple-500/20 text-purple-300 border-purple-500/30' },
    { value: 'other',        label: 'Other Ranks',           color: 'text-gray-400',   bg: 'bg-gray-500/10 border-gray-500/20',     badge: 'bg-gray-500/20 text-gray-300 border-gray-500/30' },
  ],
  airforce: [
    { value: 'commissioned', label: 'Commissioned Officers', color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/20', badge: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30' },
    { value: 'jco',          label: 'JCO',                   color: 'text-blue-400',   bg: 'bg-blue-500/10 border-blue-500/20',     badge: 'bg-blue-500/20 text-blue-300 border-blue-500/30' },
    { value: 'nco',          label: 'NCO',                   color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/20', badge: 'bg-purple-500/20 text-purple-300 border-purple-500/30' },
    { value: 'other',        label: 'Other Ranks',           color: 'text-gray-400',   bg: 'bg-gray-500/10 border-gray-500/20',     badge: 'bg-gray-500/20 text-gray-300 border-gray-500/30' },
  ],
  bgb: [
    { value: 'commissioned', label: 'Commissioned Officers', color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/20', badge: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30' },
    { value: 'jco',          label: 'JCO',                   color: 'text-blue-400',   bg: 'bg-blue-500/10 border-blue-500/20',     badge: 'bg-blue-500/20 text-blue-300 border-blue-500/30' },
    { value: 'nco',          label: 'NCO',                   color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/20', badge: 'bg-purple-500/20 text-purple-300 border-purple-500/30' },
    { value: 'other',        label: 'Other Ranks',           color: 'text-gray-400',   bg: 'bg-gray-500/10 border-gray-500/20',     badge: 'bg-gray-500/20 text-gray-300 border-gray-500/30' },
  ],
  coastguard: [
    { value: 'commissioned', label: 'Commissioned Officers', color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/20', badge: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30' },
    { value: 'cpo',          label: 'CPO',                   color: 'text-blue-400',   bg: 'bg-blue-500/10 border-blue-500/20',     badge: 'bg-blue-500/20 text-blue-300 border-blue-500/30' },
    { value: 'nco',          label: 'NCO',                   color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/20', badge: 'bg-purple-500/20 text-purple-300 border-purple-500/30' },
  ],
  police: [
    { value: 'gazetted',     label: 'Gazetted Officers (BCS)',  color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/20', badge: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30' },
    { value: 'subordinate',  label: 'Subordinate Officers',     color: 'text-blue-400',   bg: 'bg-blue-500/10 border-blue-500/20',     badge: 'bg-blue-500/20 text-blue-300 border-blue-500/30' },
    { value: 'constabulary', label: 'Constabulary',             color: 'text-gray-400',   bg: 'bg-gray-500/10 border-gray-500/20',     badge: 'bg-gray-500/20 text-gray-300 border-gray-500/30' },
  ],
  rab: [
    { value: 'rab', label: 'RAB Designation', color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20', badge: 'bg-red-500/20 text-red-300 border-red-500/30' },
  ],
}

// All unique categories for dropdown
export const allCategories = [
  { value: 'commissioned', label: 'Commissioned Officers' },
  { value: 'jco',          label: 'JCO' },
  { value: 'cpo',          label: 'CPO' },
  { value: 'nco',          label: 'NCO' },
  { value: 'other',        label: 'Other Ranks' },
  { value: 'gazetted',     label: 'Gazetted Officers (BCS)' },
  { value: 'subordinate',  label: 'Subordinate Officers' },
  { value: 'constabulary', label: 'Constabulary' },
  { value: 'rab',          label: 'RAB Designation' },
]
