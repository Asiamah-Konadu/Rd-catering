-- Auto-generated Accra Corporate Directory Seed (Ministries, Banks & Head Offices)
-- Generated at 2026-11-30T15:52:49.220Z

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_ministry-of-finance',
  'Ministry of Finance',
  'ministry-of-finance',
  '28th February Road, Finance Drive, Ministries, Accra',
  'Accra',
  'Greater Accra',
  'Main Reception / Security Desk',
  NULL,
  '+233 302 747 197',
  'info@mofep.gov.gh',
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Government Ministry',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_ministry-of-education',
  'Ministry of Education',
  'ministry-of-education',
  'Block K, Ground Floor, Ministries, Accra',
  'Accra',
  'Greater Accra',
  'Main Reception / Security Desk',
  NULL,
  '+233 302 683 627',
  'pro@moe.gov.gh',
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Government Ministry',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_ministry-of-roads-and-highways',
  'Ministry of Roads and Highways',
  'ministry-of-roads-and-highways',
  'Ministries Enclave, Accra (P.O. Box M.57)',
  'Accra',
  'Greater Accra',
  'Main Reception / Security Desk',
  NULL,
  '+233 30 700 7001',
  'info@mrh.gov.gh',
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Government Ministry',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_ministry-of-food-and-agriculture',
  'Ministry of Food and Agriculture (MoFA)',
  'ministry-of-food-and-agriculture',
  'Crescit Road, Ministries, Accra',
  'Accra',
  'Greater Accra',
  'Main Reception / Security Desk',
  NULL,
  '+233 302 671 534',
  'srid@mofa.gov.gh',
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Government Ministry',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_ministry-of-local-government',
  'Ministry of Local Government, Chieftaincy and Religious Affairs',
  'ministry-of-local-government',
  'Ministries Enclave, Accra (P.O. Box M.50)',
  'Accra',
  'Greater Accra',
  'Main Reception / Security Desk',
  NULL,
  '+233 302 664 763',
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Government Ministry',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_ministry-of-communications',
  'Ministry of Communications, Digital Technology and Innovations',
  'ministry-of-communications',
  '5th & 6th Floors, MOC Office Complex, Abdul Diouf Road, Ridge, Accra',
  'Accra',
  'Greater Accra',
  'Ground Floor Security / Reception',
  NULL,
  '+233 303 982 839',
  'info@moc.gov.gh',
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Government Ministry | Digital Address: GA-079-0539',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_ministry-of-trade-and-industry',
  'Ministry of Trade, Agribusiness and Industry (MoTAI)',
  'ministry-of-trade-and-industry',
  'Ridge, Accra',
  'Accra',
  'Greater Accra',
  'Main Reception / Security Desk',
  NULL,
  '+233 302 686 528',
  'motichief@moti.gov.gh',
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Government Ministry | Digital Address: GA-144-0150',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_ministry-of-youth-development',
  'Ministry of Youth Development and Empowerment',
  'ministry-of-youth-development',
  'Starlet 91 Road, near Accra Sports Stadium, Cantonments/Osu, Accra',
  'Accra',
  'Greater Accra',
  'Main Reception / Security Desk',
  NULL,
  '+233 303 982 324',
  'info@myde.gov.gh',
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Government Ministry',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_ministry-of-foreign-affairs',
  'Ministry of Foreign Affairs and Regional Integration',
  'ministry-of-foreign-affairs',
  'Sola Road, Ridge / Cantonments Enclave, Accra',
  'Accra',
  'Greater Accra',
  'Main Gate Security / Reception',
  NULL,
  '+233 302 664 952',
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Government Ministry',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_ministry-of-health',
  'Ministry of Health (MOH)',
  'ministry-of-health',
  'Sekou Toure Street, North Ridge (Adjacent to NHIA Head Office), Accra',
  'Accra',
  'Greater Accra',
  'Main Reception / Security Desk',
  NULL,
  '+233 302 665 651',
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Government Ministry | Digital Address: GA-029-4296',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_ministry-of-energy',
  'Ministry of Energy and Green Transition',
  'ministry-of-energy',
  'Ministries Enclave / Kinbu Road, Accra',
  'Accra',
  'Greater Accra',
  'Main Reception / Security Desk',
  NULL,
  '+233 302 683 961',
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Government Ministry | Digital Address: GL-063-5498',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_ministry-of-interior',
  'Ministry of the Interior',
  'ministry-of-interior',
  'Starlets ''91 Road, Ministries, Accra',
  'Accra',
  'Greater Accra',
  'Main Gate Security / Reception',
  NULL,
  '+233 302 684 405',
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Government Ministry | Digital Address: GA-111-5377',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_ministry-of-lands-and-natural-resources',
  'Ministry of Lands and Natural Resources',
  'ministry-of-lands-and-natural-resources',
  'Starlets ''91 Street, Ministries, Accra',
  'Accra',
  'Greater Accra',
  'Main Reception / Security Desk',
  NULL,
  '+233 302 666 049',
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Government Ministry',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_ministry-of-justice',
  'Office of the Attorney-General and Ministry of Justice',
  'ministry-of-justice',
  'Ministries Enclave, Accra',
  'Accra',
  'Greater Accra',
  'Main Reception / Security Desk',
  NULL,
  '+233 302 665 051',
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Government Ministry | Digital Address: GA-110-0587',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_ministry-of-defence',
  'Ministry of Defence',
  'ministry-of-defence',
  'The Square, Airport Bypass, Cantonments, Accra',
  'Accra',
  'Greater Accra',
  'Main Gate Security / Reception',
  NULL,
  '+233 302 761 116',
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Government Ministry | Digital Address: GL-092-6627',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_bank-of-ghana',
  'Bank of Ghana (Head Office)',
  'bank-of-ghana',
  'The Bank Square, 42 Castle Road, Ridge, Accra',
  'Accra',
  'Greater Accra',
  'Main Gate Security / Reception',
  NULL,
  NULL,
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Central Bank Head Office',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_gcb-bank',
  'GCB Bank PLC (Head Office)',
  'gcb-bank',
  'GCB Head Office, No. 2 Thorpe Road (High Street / Thorpe Link), Accra',
  'Accra',
  'Greater Accra',
  'Front Desk / Security Reception',
  NULL,
  NULL,
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Commercial Bank Head Office',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_ecobank-ghana',
  'Ecobank Ghana PLC (Head Office)',
  'ecobank-ghana',
  '2 Morocco Lane, Off Independence Avenue, Ministerial Area, Ridge, Accra',
  'Accra',
  'Greater Accra',
  'Ground Floor Reception / Security',
  NULL,
  NULL,
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Commercial Bank Head Office',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_stanbic-bank',
  'Stanbic Bank Ghana (Head Office)',
  'stanbic-bank',
  'Stanbic Heights, 215 South Liberation Link, Airport City, Accra',
  'Accra',
  'Greater Accra',
  'Front Desk / Security Reception, Ground Floor',
  NULL,
  '0302815700',
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Commercial Bank Head Office',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_absa-bank-ghana',
  'Absa Bank Ghana (Head Office)',
  'absa-bank-ghana',
  'Absa Place, No. 64 Independence Avenue, Ridge, Accra',
  'Accra',
  'Greater Accra',
  'Main Reception / Security Desk',
  NULL,
  NULL,
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Commercial Bank Head Office',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_fidelity-bank-ghana',
  'Fidelity Bank Ghana (Head Office)',
  'fidelity-bank-ghana',
  'Ridge Towers, 10 Ambassadorial Enclave, West Ridge, Accra',
  'Accra',
  'Greater Accra',
  'Ground Floor Reception / Security',
  NULL,
  NULL,
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Commercial Bank Head Office',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_calbank-plc',
  'CalBank PLC (Head Office)',
  'calbank-plc',
  '23 Independence Avenue, North Ridge, Accra',
  'Accra',
  'Greater Accra',
  'Main Reception / Security Desk',
  NULL,
  NULL,
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Commercial Bank Head Office',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_consolidated-bank-ghana',
  'Consolidated Bank Ghana (CBG Head Office)',
  'consolidated-bank-ghana',
  'First Floor, Manet Tower 3, Airport City, Accra',
  'Accra',
  'Greater Accra',
  'Manet Tower 3 Reception / Security',
  NULL,
  NULL,
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Commercial Bank Head Office',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_zenith-bank-ghana',
  'Zenith Bank Ghana (Head Office)',
  'zenith-bank-ghana',
  'Zenith Heights, No. 37 Independence Avenue, Accra',
  'Accra',
  'Greater Accra',
  'Main Reception / Security Desk',
  NULL,
  NULL,
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Commercial Bank Head Office',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_access-bank-ghana',
  'Access Bank Ghana (Head Office)',
  'access-bank-ghana',
  'Starlets ''91 Road (Opposite Accra Sports Stadium), Osu, Accra',
  'Accra',
  'Greater Accra',
  'Main Reception / Security Desk',
  NULL,
  NULL,
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Commercial Bank Head Office',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_standard-chartered-ghana',
  'Standard Chartered Bank Ghana (Head Office)',
  'standard-chartered-ghana',
  'Standard Chartered Bank Building, 87 Independence Avenue, Accra',
  'Accra',
  'Greater Accra',
  'Main Reception / Security Desk',
  NULL,
  NULL,
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Commercial Bank Head Office',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_republic-bank-ghana',
  'Republic Bank (Ghana) PLC (Head Office)',
  'republic-bank-ghana',
  'Republic Court, No. 5, Block 3, Section 28, Independence Avenue (Near Ridge Roundabout), Accra',
  'Accra',
  'Greater Accra',
  'Main Reception / Security Desk',
  NULL,
  NULL,
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Commercial Bank Head Office',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_uba-ghana',
  'UBA Ghana (Head Office)',
  'uba-ghana',
  'Heritage Tower, Ambassadorial Enclave, Off Liberia Road, Ridge, Accra',
  'Accra',
  'Greater Accra',
  'Heritage Tower Reception / Security',
  NULL,
  NULL,
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Commercial Bank Head Office',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_societe-generale-ghana',
  'Societe Generale Ghana (Head Office)',
  'societe-generale-ghana',
  'Head Office Building, 2nd Crescent, Royal Castle Road, Ring Road Central, Kokomlemle, Accra',
  'Accra',
  'Greater Accra',
  'Main Reception / Security Desk',
  NULL,
  NULL,
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Commercial Bank Head Office',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_prudential-bank-ghana',
  'Prudential Bank Limited (Head Office)',
  'prudential-bank-ghana',
  '8 John Hammond Street (formerly Nima Avenue), Ring Road Central, Accra',
  'Accra',
  'Greater Accra',
  'Main Reception / Security Desk',
  NULL,
  NULL,
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Commercial Bank Head Office',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_first-atlantic-bank',
  'First Atlantic Bank (Head Office)',
  'first-atlantic-bank',
  'Atlantic Place, No. 1 Seventh Avenue, Ridge West, Accra',
  'Accra',
  'Greater Accra',
  'Atlantic Place Reception / Security',
  NULL,
  NULL,
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Commercial Bank Head Office',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_adb-bank-ghana',
  'Agricultural Development Bank (ADB Head Office)',
  'adb-bank-ghana',
  'Accra Financial Centre, 3rd Ambassadorial Development Area, Ridge, Accra',
  'Accra',
  'Greater Accra',
  'Accra Financial Centre Reception',
  NULL,
  NULL,
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Commercial Bank Head Office',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_national-investment-bank',
  'National Investment Bank (NIB Head Office)',
  'national-investment-bank',
  'Cedi House, Liberia Road, Accra',
  'Accra',
  'Greater Accra',
  'Cedi House Reception / Security',
  NULL,
  NULL,
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Commercial Bank Head Office',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_gtbank-ghana',
  'GTBank Ghana (Head Office)',
  'gtbank-ghana',
  '25A Castle Road, Ambassadorial Area, Ridge, Accra',
  'Accra',
  'Greater Accra',
  'Main Reception / Security Desk',
  NULL,
  NULL,
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Commercial Bank Head Office',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_fbnbank-ghana',
  'FBNBank Ghana (Head Office)',
  'fbnbank-ghana',
  '111 Liberation Road, Airport, Accra',
  'Accra',
  'Greater Accra',
  'Main Reception / Security Desk',
  NULL,
  NULL,
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Commercial Bank Head Office',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_mtn-ghana',
  'MTN Ghana (Scancom PLC Head Office)',
  'mtn-ghana',
  'Plot OER 6, Independence Avenue, West Ridge, Accra',
  'Accra',
  'Greater Accra',
  'Main Reception / Security Desk',
  NULL,
  NULL,
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Corporate Head Office — Telecommunications',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_telecel-ghana',
  'Telecel Ghana (Head Office)',
  'telecel-ghana',
  'Telecom House, Kwame Nkrumah Circle, Accra',
  'Accra',
  'Greater Accra',
  'Telecom House Reception / Security',
  NULL,
  NULL,
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Corporate Head Office — Telecommunications',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_goil-plc',
  'GOIL PLC (Head Office)',
  'goil-plc',
  'Junction of Kojo Thompson and Adjabeng Roads, House No. D659/4, Accra',
  'Accra',
  'Greater Accra',
  'Main Reception / Security Desk',
  NULL,
  NULL,
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Corporate Head Office — Energy & Oil | Digital Address: GA-105-4831',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_tullow-oil-ghana',
  'Tullow Oil Ghana (Head Office)',
  'tullow-oil-ghana',
  'Plot No. 70, George Walker Bush Highway, North Dzorwulu, Accra',
  'Accra',
  'Greater Accra',
  'Main Gate Security / Reception',
  NULL,
  NULL,
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Corporate Head Office — Energy & Oil',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_totalenergies-ghana',
  'TotalEnergies Marketing Ghana PLC (Head Office)',
  'totalenergies-ghana',
  'TotalEnergies House, 25 Liberia Road, Accra Central',
  'Accra',
  'Greater Accra',
  'TotalEnergies House Reception',
  NULL,
  NULL,
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Corporate Head Office — Energy & Oil | Digital Address: GA-077-7769',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_pwc-ghana',
  'PwC Ghana (Head Office)',
  'pwc-ghana',
  'PwC Tower, A4 Rangoon Lane, Cantonments City, Accra',
  'Accra',
  'Greater Accra',
  'PwC Tower Ground Floor Reception',
  NULL,
  NULL,
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Corporate Head Office — Professional Services',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_kpmg-ghana',
  'KPMG Ghana (Head Office)',
  'kpmg-ghana',
  'Marlin House, 13 Yiyiwa Drive, Off Olusegun Obasanjo Way, Abelenkpe, Accra',
  'Accra',
  'Greater Accra',
  'Marlin House Reception / Security',
  NULL,
  NULL,
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Corporate Head Office — Professional Services',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_deloitte-ghana',
  'Deloitte Ghana (Head Office)',
  'deloitte-ghana',
  'The Deloitte Place, Plot No. 71, Off George Walker Bush Highway, North Dzorwulu, Accra',
  'Accra',
  'Greater Accra',
  'Main Reception / Security Desk',
  NULL,
  NULL,
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Corporate Head Office — Professional Services',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_ey-ghana',
  'EY Ghana (Head Office)',
  'ey-ghana',
  '60 Rangoon Lane, Cantonments City, Accra',
  'Accra',
  'Greater Accra',
  'Main Reception / Security Desk',
  NULL,
  NULL,
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Corporate Head Office — Professional Services',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_ssnit-head-office',
  'SSNIT (Head Office)',
  'ssnit-head-office',
  'Pension House, Liberia Road, Accra Central',
  'Accra',
  'Greater Accra',
  'Pension House Reception / Security',
  NULL,
  NULL,
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Statutory Institution Head Office | Digital Address: GA-107-4293',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;

INSERT INTO Company (
  id, name, slug, address, city, region, dropoffLocation,
  contactPersonName, contactPhone, contactEmail,
  cutoffTime, batchDeliveryTime, discountPercent,
  freeDelivery, customPackaging, isActive, notes,
  createdAt, updatedAt
) VALUES (
  'comp_ghana-revenue-authority',
  'Ghana Revenue Authority (GRA Head Office)',
  'ghana-revenue-authority',
  'Head Office, Off Starlet 91 Road, Ministries, Accra',
  'Accra',
  'Greater Accra',
  'Main Reception / Security Desk',
  NULL,
  NULL,
  NULL,
  '10:30 AM',
  '12:00 PM - 1:00 PM',
  0,
  1,
  1,
  1,
  'Statutory Institution Head Office | Digital Address: GA-144-3422',
  '2026-11-30T15:52:49.220Z',
  '2026-11-30T15:52:49.220Z'
)
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  address = excluded.address,
  city = excluded.city,
  region = excluded.region,
  dropoffLocation = excluded.dropoffLocation,
  contactPhone = COALESCE(excluded.contactPhone, Company.contactPhone),
  contactEmail = COALESCE(excluded.contactEmail, Company.contactEmail),
  notes = excluded.notes,
  isActive = 1,
  updatedAt = excluded.updatedAt;
