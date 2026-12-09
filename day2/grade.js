
function getGrade(marks) { 
 if (marks >= 90) return "A"; 
    if (marks >= 75) return "B";
if(marks >= 60) return "C";
if (marks >= 40) return "D";
return "F";
}
console.log(getGrade(85)); // B
console.log(getGrade(95)); // A
console.log(getGrade(75)); // B
console.log(getGrade(60)); // C
console.log(getGrade(40)); // D
console.log(getGrade(85)); //
