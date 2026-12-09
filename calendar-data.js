/* KSLU academic calendar v88 — Student → Calendar (#calendar).
   "items" are the rows of the KSLU calendar for 2026–27, in order. "periods" are the spans the
   "Where you are now" card uses. Dates are "YYYY-MM-DD" and are read as local days; "to" is inclusive.
   An item with no "from" is not announced yet. */
(function(root){
"use strict";
root.LAW_CALENDAR={
 year:"2026–27",
 source:"KSLU academic calendar 2026–27",
 items:[
  {id:"odd-start",kind:"start",from:"2026-10-01",title:"Odd semester classes begin",text:"Semesters 1, 3 and 5 start. Your college may start a little earlier."},
  {id:"odd-end",kind:"end",from:"2027-01-28",title:"Odd semester ends",text:"Last day of classes for the odd semester."},
  {id:"odd-exams",kind:"exams",from:"2027-01-29",to:"2027-03-14",title:"Midterm vacation",text:"University exams, valuation, internship and results. Exact exam dates come in the KSLU timetable."},
  {id:"even-start",kind:"start",from:"2027-03-15",title:"Even semester classes begin",text:"College reopens. Semesters 2, 4 and 6 start."},
  {id:"even-end",kind:"end",from:"2027-07-12",title:"Even semester ends",text:"Last day of classes for the academic year."},
  {id:"even-exams",kind:"exams",from:"2027-07-13",to:"2027-08-26",title:"Vacation",text:"University exams, valuation, internship and results for the even semester."},
  {id:"next-year",kind:"start",from:"",title:"Odd semester 2027–28 reopens",text:"To be announced later by KSLU."}
 ],
 periods:[
  {id:"odd",from:"2026-10-01",to:"2027-01-28",label:"Odd semester classes",next:"Exams start after 28 Jan 2027"},
  {id:"odd-exams",from:"2027-01-29",to:"2027-03-14",label:"Exam and vacation window",next:"Even semester begins 15 Mar 2027"},
  {id:"even",from:"2027-03-15",to:"2027-07-12",label:"Even semester classes",next:"Exams start after 12 Jul 2027"},
  {id:"even-exams",from:"2027-07-13",to:"2027-08-26",label:"Exam and vacation window",next:"Next year's dates to be announced"}
 ]
};
})(typeof window==="object"?window:globalThis);
