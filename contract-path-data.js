/* Contract Path v83 — short Duolingo-style lessons for Contract–I (Indian Contract Act, 1872), KSLU Semester I.
   Written in our own simple words; check the Bare Act before an exam.
   Question types: mcq, tf, fill (tap the missing word), match (tap pairs). For mcq/fill `a` is the index of the right option. */
(function(root){
"use strict";
var DATA={
reviewedOn:"2026-12-08",
cases:[
 {match:["Carlill"],name:"Carlill v Carbolic Smoke Ball Co.",cite:"[1893] 1 QB 256, England",facts:"A company advertised that it would pay £100 to anyone who used its smoke ball as directed and still caught influenza. Mrs Carlill used it, fell ill and claimed the money."},
 {match:["Lalman"],name:"Lalman Shukla v Gauri Dutt",cite:"(1913) 11 ALJ 489, Allahabad High Court",facts:"Gauri Dutt's nephew went missing. His servant Lalman went searching and found the boy. Later, Lalman learned a reward had been announced and claimed it."},
 {match:["Harvey v Facey","Harvey"],name:"Harvey v Facey",cite:"[1893] AC 552, Privy Council",facts:"Harvey telegraphed: 'Will you sell Bumper Hall Pen? Telegraph lowest cash price.' Facey replied: 'Lowest price £900.' Harvey replied that he agreed to buy at £900."},
 {match:["Boots"],name:"Pharmaceutical Society of Great Britain v Boots Cash Chemists",cite:"[1953] 1 QB 401, England",facts:"Boots displayed medicines on open shelves for customers to pick and take to the cash desk, where a pharmacist supervised the sale. The question was where the contract was made."},
 {match:["Felthouse"],name:"Felthouse v Bindley",cite:"(1862) 11 CB (NS) 869, England",facts:"An uncle offered to buy his nephew's horse and wrote: 'If I hear no more about him, I consider the horse mine.' The nephew never replied."},
 {match:["Bhagwandas"],name:"Bhagwandas Goverdhandas Kedia v Girdharilal Parshottamdas",cite:"AIR 1966 SC 543",facts:"A firm in Ahmedabad made an offer by telephone to a firm in Khamgaon, which accepted it over the phone from Khamgaon. The parties disputed which court could hear the case."},
 {match:["Durga Prasad"],name:"Durga Prasad v Baldeo",cite:"(1880) ILR 3 All 221",facts:"At the Collector's order, the plaintiff built shops in a market. The defendant later took a shop and promised him a commission on sales. The plaintiff sued for the commission."},
 {match:["Chinnaya"],name:"Chinnaya v Ramayya",cite:"(1882) ILR 4 Mad 137",facts:"An old woman gifted land to her daughter, on condition that the daughter pays an annuity to the woman's sister (Chinnaya). The daughter promised the sister, then refused to pay."},
 {match:["Tweddle"],name:"Tweddle v Atkinson",cite:"(1861) 1 B & S 393, England",facts:"The fathers of a bride and groom agreed with each other to pay the groom money. The bride's father died without paying, and the groom sued his estate."},
 {match:["Mohori Bibee"],name:"Mohori Bibee v Dharmodas Ghose",cite:"(1903) 30 IA 114, Privy Council",facts:"Dharmodas, a minor, mortgaged his property to a moneylender, whose agent knew he was a minor. He later sued to cancel the mortgage."},
 {match:["Chikham Amiraju"],name:"Chikham Amiraju v Chikham Seshamma",cite:"(1917) ILR 41 Mad 33",facts:"A man threatened to kill himself unless his wife and son signed a release deed giving up their claim to property. They signed."},
 {match:["Derry"],name:"Derry v Peek",cite:"(1889) 14 App Cas 337, House of Lords",facts:"Directors of a tramway company said in a prospectus that it had the right to use steam power. They honestly believed approval would be a formality, but it was refused."},
 {match:["Satyabrata Ghose"],name:"Satyabrata Ghose v Mugneeram Bangur & Co.",cite:"AIR 1954 SC 44",facts:"A company agreed to develop land and sell plots. During the Second World War, part of the land was requisitioned. The company said the contract was frustrated."},
 {match:["Hadley"],name:"Hadley v Baxendale",cite:"(1854) 9 Exch 341, England",facts:"A mill's crankshaft broke. The carrier was late in taking it for repair. The mill stayed shut longer, and the owners claimed their lost profits."},
 {match:["Hochster"],name:"Hochster v De la Tour",cite:"(1853) 2 E & B 678, England",facts:"De la Tour hired Hochster as a courier for a tour starting in June. In May, he told Hochster he no longer needed him. Hochster sued at once."}
],
note:"Short study notes for revision, not legal advice. Section numbers are from the Indian Contract Act, 1872.",
units:[
{id:"k1",title:"Making a contract",sub:"Unit I · offer, acceptance, consideration",lessons:[
 {id:"k1l1",title:"Offer and acceptance",
  notes:["Agreement + enforceable by law = contract (s.2(h)). Proposal + acceptance = agreement (s.2(e)).",
   "An offer can be specific (to one person) or general (to the world, like a reward). A general offer is accepted by doing the act (Carlill).",
   "A price list, display of goods or advertisement is usually an invitation to offer, not an offer.",
   "Acceptance must be absolute and unqualified (s.7). A counter-offer rejects the original offer."],
  qs:[
  {t:"fill",q:"An agreement enforceable by law is a ___.",o:["contract","proposal","promise"],a:0,why:"Section 2(h)."},
  {t:"mcq",q:"In Carlill v Carbolic Smoke Ball, the advertisement was held to be…",o:["A general offer accepted by using the ball","Only an invitation to offer","A mere puff with no legal effect"],a:0,why:"An offer to the world can be accepted by anyone who does the act asked for."},
  {t:"mcq",q:"Harvey v Facey decided that a reply giving the lowest price is…",o:["Only information, not an offer","An offer","An acceptance"],a:0,why:"Stating a price is not an offer to sell."},
  {t:"tf",q:"Goods displayed on a shop shelf are an offer to sell.",a:false,why:"Boots case: the display is an invitation to offer. The customer makes the offer at the cash desk."},
  {t:"match",q:"Match the term to its meaning",pairs:[["General offer","Made to the public at large"],["Invitation to offer","Asking others to make offers"],["Counter-offer","Rejects and replaces the offer"]],why:"These three are easy to mix up in problem questions."},
  {t:"mcq",q:"Lalman found the missing boy without knowing a reward was offered. Could he claim it?",o:["No — there is no acceptance without knowing the offer","Yes — he did the act","Yes — but only half"],a:0,why:"Lalman Shukla v Gauri Dutt: you cannot accept an offer you do not know about."}
 ]},
 {id:"k1l2",title:"Communication and revocation",
  notes:["Communication of acceptance is complete against the proposer when it is posted; against the acceptor when it reaches the proposer (s.4).",
   "An offer can be revoked any time before acceptance is complete against the proposer (s.5).",
   "Silence is not acceptance (Felthouse v Bindley).",
   "On the phone or other instant means, the contract is made where the acceptance is heard (Bhagwandas, 1966)."],
  qs:[
  {t:"tf",q:"Silence of the offeree can be treated as acceptance if the offeror says so.",a:false,why:"Felthouse v Bindley: the offeror cannot impose silence as acceptance."},
  {t:"mcq",q:"Communication of acceptance is complete against the proposer when…",o:["The letter of acceptance is posted","The proposer reads it","The acceptor decides"],a:0,why:"Section 4: once the acceptance is put in the course of transmission, out of the acceptor's power."},
  {t:"fill",q:"An offer may be revoked at any time before acceptance is ___ against the proposer.",o:["complete","received","signed"],a:0,why:"Section 5."},
  {t:"mcq",q:"An offer is made by phone from Ahmedabad and accepted by phone from Khamgaon. Where is the contract made?",o:["Ahmedabad — where acceptance was heard","Khamgaon","Both places equally"],a:0,why:"Bhagwandas v Girdharilal: for instant communication, the contract is made where the acceptance is received."},
  {t:"match",q:"Match the section to the rule",pairs:[["Section 4","Communication complete"],["Section 5","Revocation of offer and acceptance"],["Section 7","Acceptance must be absolute"]],why:"Sections 3–9 cover communication, revocation and acceptance."}
 ]},
 {id:"k1l3",title:"Consideration and privity",
  notes:["Consideration is something done, not done or promised at the desire of the promisor (s.2(d)). It can come from the promisee or any other person.",
   "An act done at someone else's desire is not consideration for this promisor (Durga Prasad v Baldeo).",
   "No consideration, no contract (s.25) — except a registered written promise out of natural love, payment for past voluntary service, and a written promise to pay a time-barred debt.",
   "Only a party to a contract can sue on it (privity) — Tweddle v Atkinson. Exceptions include trusts and family arrangements."],
  qs:[
  {t:"mcq",q:"In Durga Prasad v Baldeo, the shops were built at the Collector's request. Was there consideration for the defendant's promise?",o:["No — the act was not at the promisor's desire","Yes — the shops were built","Yes — because the Collector agreed"],a:0,why:"Consideration must move at the desire of the promisor."},
  {t:"tf",q:"Under Indian law, consideration may move from a third person, not only the promisee.",a:true,why:"Section 2(d) says 'the promisee or any other person'. Chinnaya v Ramayya."},
  {t:"match",q:"Match the exception to Section 25",pairs:[["Natural love and affection","Written and registered"],["Past voluntary service","Promise to pay for it"],["Time-barred debt","Written, signed promise to pay"]],why:"These are the three exceptions in Section 25."},
  {t:"fill",q:"An agreement without consideration is ___ (s.25), except in the listed cases.",o:["void","voidable","illegal"],a:0,why:"Section 25: no consideration, no contract."},
  {t:"mcq",q:"Tweddle v Atkinson is the leading case on…",o:["Privity of contract","Free consent","Frustration"],a:0,why:"A stranger to the contract cannot sue on it."},
  {t:"tf",q:"Consideration must be adequate (equal in value) for a contract to be valid.",a:false,why:"Inadequate consideration does not make a contract void, though the court may look at it when judging free consent."}
 ]}
]},
{id:"k2",title:"Valid contracts",sub:"Unit II · capacity, free consent, void agreements",lessons:[
 {id:"k2l1",title:"Capacity",
  notes:["Competent to contract: age of majority (18), sound mind, and not disqualified by law (s.11).",
   "A minor's agreement is void from the start (Mohori Bibee v Dharmodas Ghose, 1903). A minor cannot ratify it on becoming major.",
   "A minor's estate is liable for necessaries supplied to him (s.68).",
   "Sound mind means able to understand the contract and judge its effect on his interests (s.12)."],
  qs:[
  {t:"mcq",q:"After Mohori Bibee, a minor's agreement is…",o:["Void from the start","Voidable at the minor's option","Valid if the minor benefits"],a:0,why:"The Privy Council held a minor's agreement void ab initio."},
  {t:"tf",q:"A person who was a minor can ratify the agreement after turning 18.",a:false,why:"A void agreement cannot be ratified."},
  {t:"fill",q:"A minor's property is liable to pay for ___ supplied to him.",o:["necessaries","luxuries","gifts"],a:0,why:"Section 68 makes his estate (not him personally) liable for necessaries."},
  {t:"match",q:"Match the section",pairs:[["Section 11","Who is competent"],["Section 12","Sound mind"],["Section 68","Necessaries to an incapable person"]],why:"These three sections cover capacity."},
  {t:"mcq",q:"Which person is competent to contract?",o:["A sane adult not barred by law","A 17-year-old student","A person of unsound mind at that moment"],a:0,why:"Section 11 needs majority, sound mind and no legal bar."}
 ]},
 {id:"k2l2",title:"Free consent",
  notes:["Consent is free when not caused by coercion, undue influence, fraud, misrepresentation or mistake (s.14).",
   "Coercion (s.15): committing or threatening an act forbidden by the penal law, or unlawfully detaining property. A threat of suicide is coercion (Chikham Amiraju).",
   "Undue influence (s.16): one person dominates the other's will and uses it unfairly — e.g. doctor and patient, guru and disciple.",
   "Fraud (s.17) is a deliberate false statement. Misrepresentation (s.18) is an innocent one. Both make the contract voidable (s.19)."],
  qs:[
  {t:"match",q:"Match the section to the vice",pairs:[["Section 15","Coercion"],["Section 16","Undue influence"],["Section 17","Fraud"],["Section 18","Misrepresentation"]],why:"Sections 15–18 define the vices that spoil free consent."},
  {t:"mcq",q:"In Chikham Amiraju, a husband threatened suicide to make his wife sign a release. This was…",o:["Coercion","Undue influence","Fraud"],a:0,why:"Attempted suicide was punishable under the penal law then, so the threat was coercion."},
  {t:"tf",q:"Fraud needs a false statement made knowingly, or without belief in its truth, or recklessly.",a:true,why:"Derry v Peek: an honest belief, even if careless, is not fraud."},
  {t:"mcq",q:"A contract made by coercion, fraud or misrepresentation is…",o:["Voidable at the option of the affected party","Void","Valid"],a:0,why:"Sections 19 and 19A."},
  {t:"fill",q:"When both parties are mistaken about an essential fact, the agreement is ___ (s.20).",o:["void","voidable","valid"],a:0,why:"A bilateral mistake of fact makes the agreement void."},
  {t:"tf",q:"A mistake about Indian law lets a party avoid the contract.",a:false,why:"Section 21: a mistake of Indian law does not make a contract voidable."}
 ]},
 {id:"k2l3",title:"Void agreements",
  notes:["Object or consideration that is illegal, fraudulent, harmful or immoral makes the agreement void (s.23).",
   "Agreements in restraint of marriage (s.26), trade (s.27) and legal proceedings (s.28) are void.",
   "Uncertain agreements (s.29) and wagering agreements (s.30) are void.",
   "Exception to s.27: a seller of goodwill may agree not to carry on a similar business within local limits."],
  qs:[
  {t:"match",q:"Match the section to the void agreement",pairs:[["Section 26","Restraint of marriage"],["Section 27","Restraint of trade"],["Section 29","Uncertainty"],["Section 30","Wagering"]],why:"Sections 24–30 list the void agreements."},
  {t:"tf",q:"A seller of goodwill may agree not to start a similar business within local limits.",a:true,why:"This is the exception to Section 27."},
  {t:"mcq",q:"A promises B ₹1,000 if B beats up C. The agreement is…",o:["Void — unlawful object","Voidable","Valid"],a:0,why:"Section 23: an object forbidden by law makes the agreement void."},
  {t:"fill",q:"A bet on the result of a cricket match is a ___ agreement and is void.",o:["wagering","contingent","quasi"],a:0,why:"Section 30."},
  {t:"mcq",q:"An agreement to sell '100 tonnes of oil' without saying what kind of oil is…",o:["Void for uncertainty","Valid","Voidable"],a:0,why:"Section 29: meaning must be certain or capable of being made certain."}
 ]}
]},
{id:"k3",title:"Ending a contract",sub:"Units III–IV · discharge, frustration, damages",lessons:[
 {id:"k3l1",title:"Discharge and frustration",
  notes:["A contract ends by performance, agreement (novation, remission — ss.62–63), impossibility, operation of law, or breach.",
   "An act that becomes impossible or unlawful after the contract is made makes the contract void (s.56, frustration).",
   "In India, frustration is decided under s.56 — Satyabrata Ghose v Mugneeram Bangur (1954).",
   "Anticipatory breach: refusing before the date of performance. The other party may sue at once (s.39; Hochster v De la Tour)."],
  qs:[
  {t:"mcq",q:"Which section deals with frustration (later impossibility)?",o:["Section 56","Section 73","Section 25"],a:0,why:"Section 56, second paragraph."},
  {t:"mcq",q:"In Satyabrata Ghose, the war-time requisition of part of the land…",o:["Did not frustrate the contract — the work was only delayed","Frustrated the contract","Made it voidable"],a:0,why:"The Supreme Court held the delay did not go to the root of the contract."},
  {t:"match",q:"Match the term",pairs:[["Novation","New contract replaces the old"],["Remission","Accepting less than what is due"],["Anticipatory breach","Refusal before the due date"]],why:"Common ways a contract comes to an end."},
  {t:"tf",q:"In anticipatory breach, the innocent party must wait for the date of performance before suing.",a:false,why:"Hochster v De la Tour: he may sue at once."},
  {t:"fill",q:"A contract to do an act that later becomes impossible becomes ___ (s.56).",o:["void","voidable","valid"],a:0,why:"Supervening impossibility makes it void."}
 ]},
 {id:"k3l2",title:"Damages and quasi-contracts",
  notes:["Section 73: damages for loss that naturally arose from the breach, or that both parties knew was likely. No damages for remote, indirect loss.",
   "Hadley v Baxendale (1854): lost profits were too remote because the carrier did not know the mill would stop.",
   "Section 74: where a sum is named for breach, the court gives reasonable compensation up to that sum.",
   "Quasi-contracts (ss.68–72): no contract, but the law makes a person pay back a benefit — e.g. a finder of goods (s.71), money paid by mistake (s.72)."],
  qs:[
  {t:"mcq",q:"Hadley v Baxendale is the leading case on…",o:["Remoteness of damages","Free consent","Privity"],a:0,why:"Only natural or contemplated losses can be recovered."},
  {t:"tf",q:"Under Section 73, damages are given for remote and indirect loss.",a:false,why:"Section 73 bars remote and indirect loss."},
  {t:"match",q:"Match the quasi-contract section",pairs:[["Section 68","Necessaries to an incapable person"],["Section 71","Finder of goods"],["Section 72","Money paid by mistake or coercion"]],why:"Sections 68–72 are 'certain relations resembling those created by contract'."},
  {t:"fill",q:"Where a contract names a sum for breach, the court gives reasonable compensation not more than that sum (s.___).",o:["74","73","56"],a:0,why:"Section 74 covers penalty and liquidated damages."},
  {t:"mcq",q:"A pays B ₹500 by mistake thinking he owes it. B must…",o:["Repay it","Keep it","Pay half"],a:0,why:"Section 72: money paid by mistake must be repaid."}
 ]}
]},
{id:"k4",title:"Specific relief",sub:"Unit V · Specific Relief Act, 1963 (amended 2018)",lessons:[
 {id:"k4l1",title:"Specific relief: the basics",
  more:{text:"Go deeper: full Unit V guide (Specific Relief Act) →",href:"./?learn=contract1-unit5#syllabus"},
  notes:["Specific relief means the court orders the actual thing promised to be done, instead of only money damages.",
   "After the 2018 amendment, specific performance of a contract is the normal rule (s.10), subject to the bars in ss.11(2), 14 and 16. The plaintiff must prove readiness and willingness to perform.",
   "Section 14: no specific performance where substituted performance was taken, where the court would have to supervise a continuous duty, or where the contract depends on personal skill or is by nature determinable.",
   "Other reliefs: recovery of possession (ss.5–8), rectification, rescission and cancellation of documents, declarations (s.34), and injunctions — temporary and perpetual (ss.36–42)."],
  qs:[
  {t:"tf",q:"After 2018, specific performance is generally a matter of the court's discretion only.",a:false,why:"The 2018 amendment made it the normal rule, subject to the listed bars."},
  {t:"mcq",q:"Which contract cannot be specifically enforced?",o:["A contract to paint a portrait by a famous artist","A contract to sell a house","A contract to sell a rare old painting"],a:0,why:"Contracts depending on personal skill cannot be forced (s.14)."},
  {t:"fill",q:"A plaintiff seeking specific performance must prove ___ and willingness to perform.",o:["readiness","wealth","possession"],a:0,why:"Section 16(c)."},
  {t:"match",q:"Match the relief",pairs:[["Specific performance","Do exactly what was promised"],["Perpetual injunction","Never do the forbidden act"],["Declaration","Court states the legal position"]],why:"Different reliefs for different problems."},
  {t:"tf",q:"A person dispossessed without consent can sue within six months to get possession back, even without proving title.",a:true,why:"Section 6: a quick remedy against dispossession not by due process of law."}
 ]}
]}
]};
(root.LAW_PATHS=root.LAW_PATHS||[]).push({id:"contract-path",name:"Contract Path",short:"Contract",hash:"contractpath",key:"law-learning-contract-path-v1",
 lead:"Contract–I (Indian Contract Act, 1872) in short lessons. Finish one to open the next. KSLU Semester I.",data:DATA});
root.CONTRACT_PATH=DATA;
})(window);
