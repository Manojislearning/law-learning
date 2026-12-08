/* Lesson Scroll v84 — a slow, swipe-up story for complete beginners, shown before a lesson's quiz.
   One idea per screen, in simple English. Keyed by lesson id from torts-path-data.js.
   Card kinds:
     big    — emoji, title, one or two short lines
     story  — lines that appear one by one
     reveal — words that open their meaning when tapped
     sort   — three wrongs side by side, tap each to see what the court gives
     check  — one quick tap question with instant feedback (a = index of the right option)
     exam   — a line to write in the exam
     end    — summary and the button to start the quiz */
(function(root){
"use strict";
var S=root.LESSON_SCROLLS=root.LESSON_SCROLLS||{};
Object.assign(S,{
u1l1:{
 title:"What is a tort?",
 minutes:2,
 cards:[
  {k:"big",e:"⚖️",h:"What is a tort?",p:["Two minutes. No law background needed.","Swipe up to start."]},

  {k:"story",e:"🛵",h:"A small story",lines:[
   "Ravi rides his bike carelessly in Jayanagar.",
   "He hits Suresh's parked car. 💥",
   "The car is badly damaged. Suresh has to pay ₹20,000 for repairs.",
   "Suresh asks: “Who will pay for this?”"]},

  {k:"big",e:"👉",h:"That wrong is a tort",p:["Ravi did a wrong to Suresh, one person to another.","Suresh can go to a civil court and ask Ravi to pay. That is a tort case."]},

  {k:"reveal",h:"Two people in every case",hint:"Tap each word",items:[
   ["Plaintiff","The person who files the case. Here: Suresh."],
   ["Defendant","The person who is sued. Here: Ravi."]]},

  {k:"big",e:"💰",h:"What does Suresh get?",p:["Money from Ravi, to make up for his loss.","This money is called damages."]},

  {k:"big",e:"🧑‍⚖️",h:"Who fixes the amount?",p:["The judge decides it after hearing the case. It is not fixed before.","So we say damages in tort are unliquidated: not fixed in advance."]},

  {k:"big",e:"🌀",h:"Why the name “tort”?",p:["From the Latin word tortum: twisted or crooked.","A tort is conduct that is not straight."]},

  {k:"sort",h:"Three kinds of wrongs",hint:"Tap each card to see what the court gives",items:[
   ["🚔","Crime","Punishment: jail or fine. The State files the case."],
   ["🚗","Tort","Money (damages) to the person hurt. That person files the case."],
   ["📝","Breach of contract","Damages for breaking a promise you made in an agreement."]]},

  {k:"check",q:"Suresh wants money for his car. Who files the case?",o:["Suresh himself","The police"],a:0,
   yes:"Right. In a tort, the person who suffered files the case.",no:"Not this time. Police and the State file crime cases. In a tort, the person who suffered files it."},

  {k:"story",e:"👋",h:"One act, two cases",lines:[
   "Ravi slaps Suresh in an argument.",
   "Crime: the State can prosecute Ravi for causing hurt.",
   "Tort: Suresh can also sue Ravi for money. This tort is called battery.",
   "So one act can be both a crime and a tort."]},

  {k:"check",q:"In a tort case, who decides how much money is paid?",o:["The court","It is fixed before"],a:0,
   yes:"Correct. That is why tort damages are called unliquidated.",no:"Not quite. In tort, the court decides the amount, so the damages are unliquidated."},

  {k:"exam",h:"Write this in your exam",line:"Section 2(m) of the Limitation Act, 1963: “tort” means a civil wrong which is not exclusively a breach of contract or breach of trust.",tip:"Start your answer with this line, then give the Ravi–Suresh example in your own words."},

  {k:"end",h:"In one line",line:"Tort = a civil wrong → the person hurt sues → the court gives damages.",btn:"Start the quiz →"}
 ]}
});
})(window);
