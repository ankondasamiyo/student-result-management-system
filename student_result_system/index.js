const student = {
  1: {
    name: "Rahim",
    marks: {
      physics: 100,
      chemistry: 80,
      math: 90,
    },
    totalmarks: null,
    average: null,
    grade: "",


  },

  2: {

    name: "Karim",
    marks: {
      physics: 100,
      chemistry: 60,
      math: 70,
    },
    totalmarks: null,
    average: null,
    grade: "",

  },

  3: {

    name: "Hasan",
    marks: {
      physics: 100,
      chemistry: 85,
      math: 80,
    },
    totalmarks: null,
    average: null,
    grade: "",
  },
};

function isObject(obj) {
  return typeof obj === 'object';
}

function totalNumber() {


  for (let id in student) {

    let marks = 0;
    for (let prop in student[id]) {

      if (isObject(student[id][prop])) {

        for (let sub in student[id][prop]) {
          marks += student[id][prop][sub];
        }
      }
    }
    student[id].totalmarks = marks;
  }

}


function calculateAverage() {

  for (let id in student) {
    student[id].average = student[id].totalmarks / 3;

  }
}

function calculateGrade() {

  for (let id in student) {
    let avg = student[id].average;
    let grade = "";

    if (avg >= 80)
      grade += "A+";
    else if (avg >= 75)
      grade += "A";
    else if (avg >= 70)
      grade += "A-";
    else if (avg >= 65)
      grade += "B+";
    else if (avg >= 60)
      grade += "B";
    else if (avg >= 55)
      grade += "B-";
    else if (avg >= 50)
      grade += "C";
    else
      grade += "F";
    student[id].grade = grade;

  }
}


function countStudents() {

  let count = 0;
  for (let id in student) {
    count++;
  }
  return count;
}


function highestScorer() {

  let highest = 0;
  let highestScorer;
  for (let id in student) {

    if (highest < student[id].average) {
      highest = student[id].average;
      highestScorer = student[id].name;
    }
  }
  return highestScorer;
}


function highestMarks() {

  let highest = 0;

  for (let id in student) {
    highest = Math.max(highest, student[id].totalmarks);
  }
  return highest;
}


function display() {

  for (let id in student) {

    console.log(`Name : ${student[id].name}`);
    console.log(`Total Marks : ${student[id].totalmarks}`);
    console.log(`Average : ${student[id].average}`);
    console.log(`Grade : ${student[id].grade}`);
    console.log("\n");

  }

  let totalStudents = countStudents();
  let maxScorer = highestScorer();
  let maxMarks = highestMarks();
  console.log("===== CLASS SUMMARY =====");
  console.log(`Total Students : ${totalStudents}`);
   console.log(`Highest Scorer : ${maxScorer}`);
    console.log(`Highest Marks : ${maxMarks}`);

}





totalNumber();
calculateAverage();
calculateGrade();
display();









