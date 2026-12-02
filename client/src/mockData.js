// TEMPORARY sample data. Replaced by the Express API in Section 4.
export const applicants = [
  { applicant_id: 1, first_name: "Juan", last_name: "Dela Cruz", school_id: "2021-0001" },
  { applicant_id: 2, first_name: "Maria", last_name: "Reyes", school_id: "2021-0002" },
  { applicant_id: 3, first_name: "Ana", last_name: "Lopez", school_id: "2021-0003" },
  { applicant_id: 4, first_name: "Mark", last_name: "Villanueva", school_id: "2021-0004" },
  { applicant_id: 5, first_name: "Liza", last_name: "Bautista", school_id: "2021-0005" },
];

const rows = [
  [1, 1, "Motorcycle", 2020, "NBA 4821", "Black", "N02-21-004512"],
  [2, 1, "Motorcycle", 2018, "NAZ 1937", "Red", "N02-21-004512"],
  [3, 1, "Motorcycle", 2022, "NHB 5509", "Blue", "N02-21-004512"],
  [4, 2, "Car", 2017, "ABC 1234", "White", "N04-15-009873"],
  [5, 2, "Car", 2021, "DAK 5678", "Silver", "N04-15-009873"],
  [6, 2, "Motorcycle", 2019, "NCE 2290", "Gray", "N04-15-009873"],
  [7, 3, "Motorcycle", 2022, "NDK 7345", "Blue", "N01-22-015620"],
  [8, 3, "Motorcycle", 2016, "NAG 6012", "Black", "N01-22-015620"],
  [9, 3, "Tricycle", 2015, "1234 AB", "Yellow", null],
  [10, 4, "Car", 2019, "EBK 9087", "Black", "N03-19-021144"],
  [11, 4, "Motorcycle", 2023, "NFR 3318", "Orange", "N03-19-021144"],
  [12, 4, "Van", 2014, "UVA 4456", "White", "N03-19-021144"],
  [13, 5, "Car", 2020, "DDT 2671", "Red", "N05-12-003987"],
  [14, 5, "Motorcycle", 2021, "NGH 8804", "Silver", "N05-12-003987"],
  [15, 5, "SUV", 2018, "AAP 3925", "Maroon", "N05-12-003987"],
];

export const vehicles = rows.map(([vehicle_id, applicant_id, vehicle_type, year_model, plate_number, color, license_number], i) => ({
  vehicle_id, applicant_id, vehicle_type, year_model, plate_number, color, license_number,
  created_at: new Date(2026, 8, 1 + i, 9, 0).toISOString(),
}));
