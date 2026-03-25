/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface DbFamily {
  uuid: string;
  family_id: string;
  permanent_address_id: string;
  head_member_id: string | null;
  household_size: number;
  geo_code: string | null;
  vulnerability_flag: boolean;
  status: 'active' | 'inactive' | 'suspended' | 'archived';
  intake_channel: 'field_registration' | 'web_portal' | 'mobile_app' | 'bulk_import' | 'migration' | null;
  registration_status: 'draft' | 'pending_verification' | 'verified' | 'rejected';
  submitted_at: string | null;
  verified_at: string | null;
  head_first_name: string | null;
  head_last_name: string | null;
  head_national_id: string | null;
  phone: string | null;
  email: string | null;
  programme: string | null;
  payment_option: 'DIRECT_DEPOSIT' | 'CHEQUE' | 'CASH' | 'MOBILE_MONEY' | null;
  social_worker_zone: string | null;
  social_worker_code: string | null;
  application_no: string | null;
  constituency_code: string | null;
  head_middle_names: string | null;
  head_alias: string | null;
  head_mothers_maiden_name: string | null;
  mailing_address_different: boolean;
  directions_to_house: string | null;
  created_at: string;
  updated_at: string | null;
}

export interface DbFamilyMember {
  uuid: string;
  member_id: string;
  family_uuid: string;
  national_id: string | null;
  first_name: string | null;
  last_name: string | null;
  date_of_birth: string | null;
  gender: 'male' | 'female' | 'other' | null;
  relationship_to_head: 'head_of_household' | 'spouse' | 'child' | 'parent' | 'sibling' | 'grandparent' | 'grandchild' | 'son_daughter' | 'other_family' | 'non_family' | 'other' | null;
  current_address_id: string | null;
  alive_flag: boolean;
  marital_status: 'single' | 'married' | 'divorced' | 'widowed' | 'separated' | null;
  phone: string | null;
  email: string | null;
  member_status: string | null;
  annual_income: number | null;
  middle_names: string | null;
  alias: string | null;
  mothers_maiden_name: string | null;
  trn: string | null;
  nis_no: string | null;
  id_type: 'drivers_license' | 'passport' | 'voters_id' | 'senior_citizen_id' | 'none' | null;
  id_number: string | null;
  birth_entry_number: string | null;
  is_twin: boolean;
  order_number: number | null;
  occupation: string | null;
  contact_no_1: string | null;
  contact_no_2: string | null;
  union_status: 'married' | 'common_law' | 'divorced' | 'separated' | 'widowed' | 'visiting' | 'single' | 'none' | null;
  last_school_completed: 'completed_primary' | 'some_secondary' | 'completed_secondary' | 'post_secondary' | 'tertiary' | 'none' | null;
  school_name: string | null;
  school_parish: string | null;
  school_attended_since: string | null;
  pregnant: 'yes' | 'no' | 'lactating' | null;
  pregnancy_due_date: string | null;
  has_disability: boolean;
  has_visual_impairment: boolean;
  has_hiv: boolean;
  has_other_condition: boolean;
  receives_pension: boolean;
  pension_number: string | null;
  clinic_name: string | null;
  clinic_parish: string | null;
  clinic_number: string | null;
  reg_doc_birth_certificate: boolean;
  reg_doc_id: boolean;
  reg_doc_other: boolean;
  reg_doc_marriage_certificate: boolean;
  sex_code: number | null;
  created_at: string;
  updated_at: string | null;
}

export interface DbAddress {
  uuid: string;
  address_type: 'PERMANENT' | 'CURRENT' | 'MAILING' | null;
  entity_type: 'FAMILY' | 'MEMBER' | null;
  entity_id: string | null;
  address_line_1: string | null;
  address_line_2: string | null;
  community: string | null;
  parish_ward: string | null;
  district: string | null;
  post_office: string | null;
  full_address: string | null;
  country: string | null;
  postal_code: string | null;
  area_classification: 'KMA' | 'other_town' | 'rural' | null;
  latitude: number | null;
  longitude: number | null;
}

export interface DbHouseDetails {
  uuid: string;
  family_id: string;
  dwelling_tenure: 'own' | 'rent' | 'lease' | 'government_rent' | 'live_rent_free' | 'squat' | null;
  is_own_house: boolean | null;
  own_house_count: number | null;
  has_house_insurance: boolean | null;
  outer_wall_material: 'wood' | 'stone' | 'brick' | 'concrete' | 'other' | null;
  rooms_available: number | null;
  weekly_family_spending: number | null;
  has_resident_partner: boolean | null;
  has_landline: boolean | null;
  has_internet: boolean | null;
  electricity_source: 'electricity' | 'kerosene' | 'other' | null;
  electricity_connection_number: string | null;
  pays_for_electricity: boolean | null;
  water_source: 'indoor_tap' | 'outdoor_pipe' | 'standpipe' | 'well' | 'other' | null;
  drinking_water_source: string | null;
  toilet_facility: 'water_closet_sewer' | 'water_closet_not_sewer' | 'pit' | 'other' | 'none' | null;
  is_shared_toilet: boolean | null;
  toilet_count: number | null;
  shared_households: number | null;
  garbage_disposal: 'collected' | 'dump' | 'burn' | 'garbage_truck' | 'other' | null;
  has_car: boolean | null;
  has_bike: boolean | null;
  has_other_heavy_vehicle: boolean | null;
  heavy_vehicle_type: string | null;
  has_laptop: boolean | null;
  has_desktop: boolean | null;
  has_washing_machine: boolean | null;
  has_refrigerator: boolean | null;
  has_ac: boolean | null;
  has_gas_stove: boolean | null;
  has_electric_stove: boolean | null;
  has_fan: boolean | null;
  fan_count: number | null;
  has_water_heater: boolean | null;
  has_dvd_player: boolean | null;
  has_stereo: boolean | null;
  has_video_equipment: boolean | null;
  has_sewing_machine: boolean | null;
  has_scanner: boolean | null;
  has_dryer: boolean | null;
  has_other_electrical_equipment: boolean | null;
  other_electrical_equipment: string | null;
  created_at: string;
  updated_at: string | null;
}
