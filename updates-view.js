/* Updates & Rules v91 — Student → Exams → Updates & Rules (#updates).
   KSLU calendar, circulars and rules (updates-data.js), shown with the shared scroll list (scroll-list.js). */
(function(root){
"use strict";
if(!root.LawScrollList)return;
root.LawUpdates=root.LawScrollList.mount({
 host:root.document.getElementById("updates-view"),data:root.LAW_UPDATES,route:"updates",label:"Updates",
 kicker:"KSLU · Rules and circulars",
 lead:"Short summaries of instructions and updates. Tap one to read it as a scroll in simple English.",
 foot:"Study help in simple words, not legal advice. When it matters, check the original notice or ask the college office.",
 extra:{"upd-calendar":["Open Law Calendar →","calendar"]}
});
})(window);
