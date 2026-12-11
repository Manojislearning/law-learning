/* Family Law Path v83 (v101: + partition, reunion, endowments; stridhan, gifts, wills) — short Duolingo-style lessons for Family Law–I (Hindu Law), KSLU Semester I.
   Written in our own simple words; check the Bare Acts before an exam.
   Question types: mcq, tf, fill (tap the missing word), match (tap pairs). For mcq/fill `a` is the index of the right option. */
(function(root){
"use strict";
var DATA={
reviewedOn:"2026-12-08",
cases:[
 {match:["Yagnapurushdasji"],name:"Shastri Yagnapurushdasji v Muldas Bhundardas Vaishya",cite:"AIR 1966 SC 1119",facts:"Followers of the Swaminarayan sect argued that they were not Hindus, so a temple-entry law for Hindus did not apply to their temples."},
 {match:["Sarla Mudgal"],name:"Sarla Mudgal v Union of India",cite:"(1995) 3 SCC 635",facts:"Hindu husbands converted to Islam only to marry a second wife without divorcing the first."},
 {match:["Seema v Ashwani"],name:"Seema v Ashwani Kumar",cite:"(2006) 2 SCC 578",facts:"In a matrimonial dispute, the question arose whether marriages of all religions should be compulsorily registered."},
 {match:["Amardeep Singh"],name:"Amardeep Singh v Harveen Kaur",cite:"(2017) 8 SCC 746",facts:"A couple had lived apart for years and settled every issue. They asked the court to skip the six-month waiting period for divorce by mutual consent."},
 {match:["Shilpa Sailesh"],name:"Shilpa Sailesh v Varun Sreenivasan",cite:"(2023) Supreme Court, Constitution Bench",facts:"The question was whether the Supreme Court can grant divorce on irretrievable breakdown of marriage, which is not a ground in the Hindu Marriage Act."},
 {match:["Gita Hariharan"],name:"Gita Hariharan v Reserve Bank of India",cite:"(1999) 2 SCC 228",facts:"The RBI refused a mother's application on behalf of her minor son, saying only the father could act as natural guardian."},
 {match:["Tulasamma"],name:"V. Tulasamma v Sesha Reddy",cite:"(1977) 3 SCC 99",facts:"A widow received property in a compromise in lieu of her maintenance, with only a life interest. The question was whether it became her absolute property."},
 {match:["Vineeta Sharma"],name:"Vineeta Sharma v Rakesh Sharma",cite:"(2020) 9 SCC 1",facts:"After the 2005 amendment made daughters coparceners, the question was whether a daughter gets this right if her father died before 2005."}
],
note:"Short study notes for revision, not legal advice. Check the Hindu Marriage Act, Hindu Succession Act and related Acts (all 1955–56) before an exam.",
units:[
{id:"f1",title:"Sources and schools",sub:"Unit I · dharma, sources, schools, who is a Hindu",lessons:[
 {id:"f1l1",title:"Sources of Hindu law",
  notes:["Ancient sources: Shruti (the Vedas), Smritis (Manu, Yajnavalkya, Narada), commentaries and digests, and custom.",
   "Modern sources: justice, equity and good conscience; judicial decisions (precedent); and legislation.",
   "Today legislation is the main source: the Hindu Marriage Act 1955, the Hindu Succession Act 1956, and the adoption and guardianship Acts of 1956.",
   "A custom must be ancient, certain, reasonable and not against public policy."],
  qs:[
  {t:"match",q:"Match the source",pairs:[["Shruti","The Vedas"],["Smriti","Manu, Yajnavalkya, Narada"],["Modern source","Legislation"]],why:"Shruti is what was 'heard'; Smriti is what was 'remembered'."},
  {t:"tf",q:"Legislation is today the most important source of Hindu law.",a:true,why:"The 1955–56 Acts codified most of Hindu law."},
  {t:"mcq",q:"Which is NOT a requirement of a valid custom?",o:["It must be written in a Smriti","It must be ancient","It must be certain and reasonable"],a:0,why:"A custom need not be written down; it must be ancient, certain, reasonable and not against public policy."},
  {t:"fill",q:"'Justice, equity and good ___' is a modern source of Hindu law.",o:["conscience","faith","custom"],a:0,why:"Courts used it to fill gaps where texts were silent."},
  {t:"mcq",q:"Which Act governs Hindu marriage and divorce?",o:["Hindu Marriage Act, 1955","Hindu Succession Act, 1956","Special Marriage Act, 1954 only"],a:0,why:"The Hindu Marriage Act, 1955."}
 ]},
 {id:"f1l2",title:"Schools and who is a Hindu",
  notes:["Mitakshara: commentary by Vijnaneshwara on the Yajnavalkya Smriti. Followed in most of India. Sons get a right in joint property by birth; property passes by survivorship.",
   "Dayabhaga: by Jimutavahana, followed in Bengal and Assam. No right by birth; property passes by succession.",
   "The Acts apply to Hindus by religion (including Virashaivas and Lingayats), Buddhists, Jains and Sikhs — but not Muslims, Christians, Parsis or Jews.",
   "Yagnapurushdasji (1966): the Supreme Court explained the broad features of Hinduism and held the Swaminarayan sect to be Hindu."],
  qs:[
  {t:"match",q:"Match the school to its feature",pairs:[["Mitakshara","Right by birth, survivorship"],["Dayabhaga","No right by birth, succession"]],why:"This is the classic difference between the two schools."},
  {t:"mcq",q:"Who wrote the Mitakshara?",o:["Vijnaneshwara","Jimutavahana","Manu"],a:0,why:"It is a commentary on the Yajnavalkya Smriti."},
  {t:"tf",q:"The Hindu Marriage Act applies to Sikhs, Jains and Buddhists.",a:true,why:"Section 2 covers them as well."},
  {t:"fill",q:"The Dayabhaga school is mainly followed in Bengal and ___.",o:["Assam","Karnataka","Punjab"],a:0,why:"Most of India follows Mitakshara."},
  {t:"mcq",q:"In Yagnapurushdasji, the Swaminarayan followers were held to be…",o:["Hindus","A separate religion","Outside all personal laws"],a:0,why:"The Court described Hinduism broadly and held the sect to be Hindu."}
 ]}
]},
{id:"f2",title:"Marriage and divorce",sub:"Unit II · Hindu Marriage Act, 1955 and dowry",lessons:[
 {id:"f2l1",title:"A valid Hindu marriage",
  notes:["Section 5 conditions: no living spouse (monogamy), sound mind, groom 21 and bride 18, not within prohibited degrees, and not sapindas — unless a custom allows.",
   "Section 7: marriage by customary rites. Where saptapadi is part of the rites, the marriage is complete on the seventh step.",
   "Section 11: void if bigamous, within prohibited degrees or sapindas. Section 12: voidable for impotence, unsound mind, force or fraud, or pregnancy by another man.",
   "Bigamy is a crime (s.17). Converting to Islam to marry again does not avoid it (Sarla Mudgal, 1995)."],
  qs:[
  {t:"mcq",q:"Minimum age under the Hindu Marriage Act is…",o:["Groom 21, bride 18","Both 18","Groom 18, bride 16"],a:0,why:"Section 5(iii)."},
  {t:"fill",q:"Where saptapadi is followed, the marriage is complete when the ___ step is taken.",o:["seventh","third","first"],a:0,why:"Section 7(2)."},
  {t:"match",q:"Match the defect to the result",pairs:[["Bigamy","Void marriage (s.11)"],["Impotence","Voidable marriage (s.12)"],["Under-age marriage","Not void under the HMA, but punishable (s.18)"]],why:"Void marriages have no effect; voidable ones stand until annulled. A child marriage is voidable at the child's option under the Prohibition of Child Marriage Act, 2006."},
  {t:"tf",q:"A Hindu husband can avoid bigamy by converting to Islam and marrying again.",a:false,why:"Sarla Mudgal: the first marriage still stands, and the second is bigamy."},
  {t:"mcq",q:"Seema v Ashwani Kumar (2006) directed that marriages should be…",o:["Compulsorily registered","Performed only in temples","Approved by parents"],a:0,why:"The Court directed compulsory registration of marriages of all religions."}
 ]},
 {id:"f2l2",title:"Divorce and remedies",
  notes:["Remedies: restitution of conjugal rights (s.9), judicial separation (s.10), nullity (ss.11–12) and divorce (s.13).",
   "Divorce grounds (s.13) include adultery, cruelty, desertion for two years, conversion, serious mental disorder, venereal disease, renouncing the world, and not heard of for seven years.",
   "Mutual consent (s.13B): living apart one year; second motion after six months. The six months can be waived (Amardeep Singh, 2017).",
   "No divorce petition within one year of marriage, except for exceptional hardship (s.14)."],
  qs:[
  {t:"match",q:"Match the section to the remedy",pairs:[["Section 9","Restitution of conjugal rights"],["Section 10","Judicial separation"],["Section 13","Divorce"],["Section 13B","Divorce by mutual consent"]],why:"These are the main matrimonial remedies."},
  {t:"fill",q:"Desertion is a ground for divorce if it lasts at least ___ years.",o:["two","five","seven"],a:0,why:"Section 13(1)(ib)."},
  {t:"tf",q:"The six-month waiting period for divorce by mutual consent can never be waived.",a:false,why:"Amardeep Singh v Harveen Kaur: it can be waived in suitable cases."},
  {t:"mcq",q:"Normally, a divorce petition cannot be filed within…",o:["One year of marriage","Six months of marriage","Five years of marriage"],a:0,why:"Section 14, with an exception for exceptional hardship."},
  {t:"mcq",q:"Shilpa Sailesh (2023) held that the Supreme Court can dissolve a marriage on…",o:["Irretrievable breakdown, using Article 142","Any ground the parties choose","Only adultery"],a:0,why:"Irretrievable breakdown is not in the Act, but the Supreme Court can use Article 142."}
 ]},
 {id:"f2l3",title:"Maintenance and dowry",
  notes:["During a case, a needy spouse may get interim maintenance and costs (s.24). After the decree, permanent alimony (s.25). Both husband and wife can claim.",
   "The Dowry Prohibition Act, 1961 makes giving and taking dowry an offence.",
   "Dowry death: a woman dies of burns or bodily injury, or unnaturally, within seven years of marriage, after cruelty for dowry. The BNS (old IPC s.304B) punishes it.",
   "Cruelty by husband or relatives is also an offence under the BNS (old IPC s.498A)."],
  qs:[
  {t:"tf",q:"Under the Hindu Marriage Act, a husband can also claim maintenance from his wife.",a:true,why:"Sections 24 and 25 use 'wife or husband'."},
  {t:"match",q:"Match the section",pairs:[["Section 24","Maintenance during the case"],["Section 25","Permanent alimony"]],why:"Interim versus final maintenance."},
  {t:"fill",q:"Dowry death covers an unnatural death within ___ years of marriage, after dowry cruelty.",o:["seven","five","ten"],a:0,why:"The seven-year rule is part of the definition."},
  {t:"mcq",q:"Which Act makes giving or taking dowry an offence?",o:["Dowry Prohibition Act, 1961","Hindu Marriage Act, 1955","Hindu Succession Act, 1956"],a:0,why:"The Dowry Prohibition Act, 1961."},
  {t:"tf",q:"Cruelty by the husband's relatives can also be a criminal offence.",a:true,why:"The BNS punishes cruelty by the husband or his relatives (old IPC s.498A)."}
 ]}
]},
{id:"f3",title:"Family, property and children",sub:"Units III–V · joint family, succession, partition, stridhan, wills, guardianship, adoption",lessons:[
 {id:"f3l1",title:"Joint family and succession",
  notes:["A Hindu Undivided Family includes all descendants of a common ancestor. The coparcenary is the narrower group with a right in joint property by birth.",
   "The karta manages the family property. He may sell it for legal necessity or for the benefit of the estate.",
   "From the 2005 amendment, a daughter is a coparcener by birth, like a son (s.6). Vineeta Sharma (2020): she gets this right even if her father died before 2005.",
   "A female Hindu's property is her absolute property (s.14; Tulasamma, 1977)."],
  qs:[
  {t:"tf",q:"After the 2005 amendment, a daughter is a coparcener by birth.",a:true,why:"Section 6 of the Hindu Succession Act, as amended in 2005."},
  {t:"mcq",q:"Vineeta Sharma (2020) held that a daughter's coparcenary right…",o:["Does not depend on her father being alive in 2005","Applies only if the father was alive in 2005","Applies only to married daughters"],a:0,why:"The right comes by birth, so the father's date of death does not matter."},
  {t:"fill",q:"The manager of a joint Hindu family is called the ___.",o:["karta","coparcener","sapinda"],a:0,why:"The karta manages the family and its property."},
  {t:"mcq",q:"The karta may sell joint family property for…",o:["Legal necessity or benefit of the estate","Any personal reason","Only with court permission every time"],a:0,why:"These are the recognised grounds for a karta's sale."},
  {t:"match",q:"Match the case",pairs:[["Tulasamma","Woman's property becomes absolute (s.14)"],["Vineeta Sharma","Daughter's right as coparcener"]],why:"Both are leading cases on women's property rights."}
 ]},
 {id:"f3l3",title:"Partition, reunion and endowments",
  notes:["Partition ends joint status. Severance happens by a clear declaration of intention to separate, even before the property is divided by metes and bounds.",
   "Reunion: after partition, members may come together again as a joint family by agreement. Under Mitakshara, only parties to the partition can reunite — a father, sons, brothers or paternal uncle.",
   "Religious and charitable endowment: property dedicated to a religious or charitable purpose, e.g. a temple or a math. A public endowment benefits the public; a private one, a family.",
   "The idol is a juristic person; a shebait or mahant manages the property. In Karnataka, the Hindu Religious Institutions and Charitable Endowments Act, 1997 applies."],
  qs:[
  {t:"tf",q:"Severance of joint status needs the property to be physically divided first.",a:false,why:"A clear, communicated intention to separate is enough; division by metes and bounds can follow."},
  {t:"mcq",q:"Under Mitakshara, who can reunite after a partition?",o:["Only those who were parties to the partition","Any relatives","Only women members"],a:0,why:"Traditionally a father, sons, brothers or paternal uncle who had separated."},
  {t:"match",q:"Match the term",pairs:[["Shebait","Manager of a deity's property"],["Mahant","Head of a math"],["Idol","Juristic person that holds temple property"]],why:"The deity owns; the manager manages."},
  {t:"fill",q:"An endowment that benefits the general public is a ___ endowment.",o:["public","private","joint"],a:0,why:"A family deity's endowment for the family alone is private."},
  {t:"tf",q:"A dedication of property to a temple must always be in writing.",a:false,why:"No writing is needed for a dedication made during life, unless it is made by will."}
 ]},
 {id:"f3l4",title:"Stridhan, gifts and wills",
  notes:["Stridhan is a woman's own property — gifts at marriage and other property she owns absolutely. Section 14 of the Hindu Succession Act, 1956 made her the full owner of property she holds.",
   "Tulasamma (1977): property given to a widow in place of maintenance becomes her absolute property under s.14(1). Pratibha Rani (1985): refusing to return stridhan is criminal breach of trust.",
   "Gifts follow the Transfer of Property Act, 1882: a gift of immovable property needs a registered deed signed by the donor and attested by two witnesses, accepted during the donor's life.",
   "Wills: s.30 of the Hindu Succession Act lets a Hindu will away any property, even an undivided coparcenary share. The will must be signed and attested by two witnesses (Indian Succession Act, s.63)."],
  qs:[
  {t:"tf",q:"In V. Tulasamma v Sesha Reddy, property given in lieu of maintenance became the widow's absolute property.",a:true,why:"Her pre-existing right to maintenance meant s.14(1), not 14(2), applied."},
  {t:"fill",q:"A Hindu woman became the full owner of her property under Section ___ of the Hindu Succession Act.",o:["14","8","30"],a:0,why:"Section 14 ended the old 'limited estate'."},
  {t:"mcq",q:"A gift of a house needs…",o:["A registered deed attested by two witnesses","Only an oral promise","Only payment of a price"],a:0,why:"Section 123, Transfer of Property Act, 1882. A gift is without price."},
  {t:"match",q:"Match the section to the rule",pairs:[["HSA s.14","Woman as full owner"],["HSA s.30","Hindu may make a will"],["ISA s.63","Will signed and attested by two witnesses"]],why:"Three sections for this lesson."},
  {t:"tf",q:"A Hindu cannot make a will of his share in coparcenary property.",a:false,why:"Section 30 of the Hindu Succession Act allows it."}
 ]},
 {id:"f3l2",title:"Guardianship and adoption",
  notes:["Natural guardian of a boy or unmarried girl: the father, and after him the mother. Custody of a child under five is ordinarily with the mother (s.6, Hindu Minority and Guardianship Act).",
   "Gita Hariharan (1999): 'after' means 'in the absence of' — the mother can act even while the father is alive.",
   "The welfare of the minor is the most important consideration (s.13).",
   "Adoption (HAMA, 1956): the child must be a Hindu, under 15, unmarried and not already adopted, unless custom allows. A male needs his wife's consent (s.7)."],
  qs:[
  {t:"mcq",q:"Gita Hariharan held that the word 'after' in Section 6 means…",o:["In the absence of the father","After the father's death only","After the child turns five"],a:0,why:"The mother can be natural guardian when the father is not taking care of the child."},
  {t:"fill",q:"In guardianship matters, the ___ of the minor is the most important consideration.",o:["welfare","wish","wealth"],a:0,why:"Section 13."},
  {t:"tf",q:"A married Hindu man can adopt without his wife's consent.",a:false,why:"Section 7 requires the wife's consent."},
  {t:"mcq",q:"Normally, the child to be adopted must be under…",o:["15 years","18 years","10 years"],a:0,why:"Section 10, unless custom allows otherwise."},
  {t:"match",q:"Match the Act to its subject",pairs:[["Hindu Minority and Guardianship Act","Guardians of minors"],["Hindu Adoptions and Maintenance Act","Adoption and maintenance"],["Hindu Succession Act","Inheritance"]],why:"All three were passed in 1956."}
 ]}
]}
]};
(root.LAW_PATHS=root.LAW_PATHS||[]).push({id:"family-path",name:"Family Law Path",short:"Family Law",hash:"familypath",key:"law-learning-family-path-v1",
 lead:"Family Law–I (Hindu Law) in short lessons. Finish one to open the next. KSLU Semester I.",data:DATA});
root.FAMILY_PATH=DATA;
})(window);
