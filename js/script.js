let gender = "Maile";
let income = "100000";
let area = "Pabna";

// Note: All Critaria Requried

if (gender == "Maile") {
  if (income >= 100000) {
    if (area == "abna") {
      console.log("Congrats.. You R Perfect..!");
    } else {
      console.log("Error: Pabna Chara onno kono jaygay Biye Dibona");
    }
  } else {
    console.log("Error: You are Fokir.. Age Borolok How..");
  }
} else {
  console.log("Error: We Are Looking For Mail Candidate");
}

let marks = 95;
if(marks < 0 || marks > 100) {
  console.log("No Missing Number");
  
}
else if (marks >= 33 && marks <= 39) {
  console.log("You Got D");
}
else if (marks >= 40 && marks <= 49) {
  console.log("You Got C");
}
else if (marks >= 50 && marks <= 59) {
  console.log("You Got B");
}
else if (marks >= 60 && marks <= 59) {
  console.log("You Got A-");
}
else if (marks >= 70 && marks <= 79) {
  console.log("You Got A");
}
else if (marks >= 80 && marks <= 100) {
  console.log("You Got A+");
}
else{
  console.log("You Are Failed");
}
