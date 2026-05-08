const Student = require('../models/Student');

const SAMPLE_STUDENTS = [
  { name: 'Divya Menon',    regNo: '2101010', marks: 95, address: 'Bhubaneswar', email: 'divya@soa.ac.in' },
  { name: 'Neha Das',       regNo: '2101004', marks: 91, address: 'Rourkela',    email: 'neha@soa.ac.in' },
  { name: 'Aarav Sharma',   regNo: '2101001', marks: 88, address: 'Bhubaneswar', email: 'aarav@soa.ac.in' },
  { name: 'Vikram Rao',     regNo: '2101007', marks: 77, address: 'Berhampur',   email: 'vikram@soa.ac.in' },
  { name: 'Rohit Singh',    regNo: '2101003', marks: 62, address: 'Puri',        email: 'rohit@soa.ac.in' },
  { name: 'Arjun Nair',     regNo: '2101005', marks: 55, address: 'Sambalpur',   email: 'arjun@soa.ac.in' },
  { name: 'Ananya Gupta',   regNo: '2101008', marks: 45, address: 'Kendujhar',   email: 'ananya@soa.ac.in' },
  { name: 'Priya Patel',    regNo: '2101002', marks: 35, address: 'Cuttack',     email: 'priya@soa.ac.in' },
  { name: 'Sneha Roy',      regNo: '2101006', marks: 22, address: 'Balasore',    email: 'sneha@soa.ac.in' },
  { name: 'Kiran Kumar',    regNo: '2101009', marks: 10, address: 'Angul',       email: 'kiran@soa.ac.in' },
];

async function seedData() {
  const count = await Student.countDocuments();
  if (count > 0) {
    console.log(`Database already has ${count} students — skipping seed`);
    return;
  }
  await Student.insertMany(SAMPLE_STUDENTS);
  console.log(`Seeded ${SAMPLE_STUDENTS.length} sample students`);
}

module.exports = { seedData };
