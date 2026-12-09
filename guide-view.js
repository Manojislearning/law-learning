/* Law Guide v91 — Student → Study → Law Guide (#guide).
   Long beginner scrolls on law degrees, course and exam words, kinds of lawyers, and courts and judges
   (guide-data.js), shown with the shared scroll list (scroll-list.js). */
(function(root){
"use strict";
if(!root.LawScrollList)return;
root.LawGuide=root.LawScrollList.mount({
 host:root.document.getElementById("guide-view"),data:root.LAW_GUIDE,route:"guide",label:"Law Guide scrolls",
 kicker:"Degrees · Lawyers · Judges",
 lead:"Everything around a law degree in India, from the first semester to the Supreme Court. Four long scrolls in easy English, one idea per screen.",
 foot:"Rules on exams and eligibility change. Checked on "+(root.LAW_GUIDE&&root.LAW_GUIDE.checked||"")+"; always confirm with the latest official notification.",
 extra:{"guide-terms":["Open Exam Pattern →","exam"],"guide-judges":["Open Law Calendar →","calendar"]}
});
})(window);
