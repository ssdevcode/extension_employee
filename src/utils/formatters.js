// ==============================
// src/utils/formatters.js
// ==============================
export const formatName = (p) =>
  `${p.names?.[0]?.firstName || ''} ${p.names?.[0]?.lastName || ''}`;

export const getEmail = (p) =>
  p.emails?.[0]?.address || 'N/A';

export const getPhone = (p) =>
  p.phones?.[0]?.number || 'N/A';

export const getBannerId = (p) =>
  p.credentials?.find(c => c.type === 'bannerId')?.value || 'N/A';

export const getRole = (p) =>
  p.roles?.[0]?.role || 'N/A';

export const getAddress = (p) =>
  p.addresses?.[0]?.city || 'N/A';
