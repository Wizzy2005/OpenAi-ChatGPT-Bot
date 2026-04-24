/**
 * South African University Admissions Helper (starter)
 *
 * This is a small prototype rule engine to help a student estimate
 * which courses they may qualify for.
 */

const applicant = {
  name: 'Sample Applicant',
  marks: {
    English: 72,
    Mathematics: 68,
    'Physical Sciences': 64,
    'Life Sciences': 70,
    Geography: 74,
    'Xitsonga HL': 78,
  },
};

const courses = [
  {
    university: 'University of Pretoria',
    course: 'BSc Computer Science',
    minAps: 34,
    requiredSubjects: {
      English: 60,
      Mathematics: 70,
    },
  },
  {
    university: 'University of Cape Town',
    course: 'BCom',
    minAps: 33,
    requiredSubjects: {
      English: 65,
      Mathematics: 60,
    },
  },
  {
    university: 'University of Johannesburg',
    course: 'BSc Biological Sciences',
    minAps: 30,
    requiredSubjects: {
      English: 55,
      'Life Sciences': 60,
      Mathematics: 50,
    },
  },
];

function percentageToAps(mark) {
  if (mark >= 80) return 7;
  if (mark >= 70) return 6;
  if (mark >= 60) return 5;
  if (mark >= 50) return 4;
  if (mark >= 40) return 3;
  if (mark >= 30) return 2;
  return 1;
}

function calculateAps(marks) {
  return Object.values(marks).reduce((sum, mark) => sum + percentageToAps(mark), 0);
}

function meetsSubjectRequirements(marks, requiredSubjects) {
  return Object.entries(requiredSubjects).every(([subject, minMark]) => {
    const subjectMark = marks[subject] ?? -1;
    return subjectMark >= minMark;
  });
}

function getQualifiedCourses(applicantData, courseCatalog) {
  const aps = calculateAps(applicantData.marks);

  return courseCatalog
    .filter((course) => aps >= course.minAps)
    .filter((course) => meetsSubjectRequirements(applicantData.marks, course.requiredSubjects))
    .map((course) => ({ ...course, applicantAps: aps }));
}

const results = getQualifiedCourses(applicant, courses);

console.log(`Applicant: ${applicant.name}`);
console.log(`Estimated APS: ${calculateAps(applicant.marks)}`);
console.log('Potential qualifying courses:');

if (!results.length) {
  console.log('- No matching courses found. Improve marks or adjust course targets.');
} else {
  results.forEach((item) => {
    console.log(`- ${item.university}: ${item.course} (requires APS ${item.minAps}, you have ${item.applicantAps})`);
  });
}
