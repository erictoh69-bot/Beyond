'use strict';
/* ===== BEYOND – site logic. Edit only CONFIG. =====
   SHEET_ID: the ID in the Google Sheet URL.
   *_GID: the number after "gid=" in the URL when that tab is open. Used for the raw CSV export,
   which keeps every cell exactly as typed. If it is wrong or missing, the tab name is used instead. */
const CONFIG = { SHEET_ID: '1fdNEuTcdcp4WrXALEOHjiZG9XRlX2IJXZIPwGoRj_p8', RES_TAB: 'Resources', RES_GID: '1057308780', WALL_TAB: 'Wall', WALL_GID: '372891877', RECENT: 6 };
const NAV = [['home','nav_home'],['all','nav_all'],['class8','nav_class8'],['class9','nav_class9'],['class10','nav_class10'],['qbank','nav_qbank'],['exam','nav_exam'],['extra','nav_extra'],['mcq','nav_mcq'],['routine','nav_routine'],['ask','nav_ask'],['submit','nav_submit'],['aicheck','nav_aicheck'],['contact','nav_contact'],['wall','nav_wall'],['saved','nav_saved']];
const BNAV = [['home','nav_home'],['class8','nav_class8'],['class9','nav_class9'],['class10','nav_class10'],['mcq','nav_mcq'],['saved','nav_saved']];
/* Subject buttons, in display order. Any subject in the sheet that does not match one of these
   (e.g. Physics, ICT, Higher Math) is grouped under OTHER. */
const SUBJECTS = ['Bangla','English','Math','Science','Biology','Chemistry'];
const OTHER = 'Others';
const ALL_SUBJECTS = [...SUBJECTS, OTHER];
/* Other spellings that count as the same subject. "Bangla 1st Paper", "English 2nd Paper" etc. also match. */
const SUB_ALIAS = { Bangla:['bangla','bengali','বাংলা'], English:['english','ইংরেজি'], Math:['math','maths','mathematics','generalmath','generalmathematics','গণিত'] };
const WALL_CATS = ['A Thought for Today',"A Teacher's Note",'Words of Encouragement','Ask Yourself','Beyond Books','Curiosity Corner','Life Lessons','Questions Worth Asking'];
const POP = ['Acid','Tag Questions','Suggestion','Chapter 5','MCQ','Practical'];
const NEW_DAYS = 7;
/* ---------- MCQ exam sets ----------
   Sample sets to start with. Each question: q, options (4), answer = index of the
   correct option (0-3), exp = short explanation shown in the result.
   To add a set, copy one set object, change id/title/questions. */
const MCQ_SETS = [
{id:"math-set-function-1",cls:"10",subject:"Math",title:"General Math — Exercise 2: Set and Function",desc:"Exercise 2: Set and Function. English Version.",
  questions:[
  {"q": "Which is the set-builder method form of B = {1, 2, 3, 4, 5, 6}?", "options": ["{x : x ∈ N and x < 6}", "{x : x ∈ N and 1 < x < 6}", "{x : x ∈ N and 1 ≤ x ≤ 6}", "{x : x ∈ N and x > 1}"], "answer": 2, "exp": "The elements of set B are 1 or greater than 1, and 6 or smaller than 6.\n∴ B = {1, 2, 3, 4, 5, 6}\nB = {x : x ∈ N and 1 ≤ x ≤ 6}"},
  {"q": "What is a set of the form {x ∈ N : 9 < x < 10} called?", "options": ["finite set", "infinite set", "empty set", "disjoint set"], "answer": 2, "exp": "Let A = {x ∈ N : 9 < x < 10}, that is, the set of all natural numbers greater than 9 and smaller than 10. But there is no natural number greater than 9 and smaller than 10. Therefore, the set {x ∈ N : 9 < x < 10} is an empty set.\n∴ A = {}"},
  {"q": "A set whose number of elements can be determined by counting is called—", "options": ["parallel set", "finite set", "infinite set", "number set"], "answer": 1, "exp": "A set whose number of elements can be determined by counting is called a finite set."},
  {"q": "What symbol is used to show a subset in a Venn diagram?", "options": ["Circular or triangular region", "'U' or 'C' symbol", "'⊂' or '⊆' symbol", "Rectangular or square region"], "answer": 0, "exp": "In a Venn diagram, a circular or triangular region is used for a subset."},
  {"q": "If the number of subsets of set A is 32, what is the number of elements of set A?", "options": ["3", "4", "8", "5"], "answer": 3, "exp": "We know that if the number of elements of a set is n, the number of its subsets is 2ⁿ. The number of elements of set A is 5.\n2ⁿ = 32\n2ⁿ = 2⁵\n∴ n = 5"},
  {"q": "Which is the symbol of a proper subset?", "options": ["⊂", "∈", "⊆", "∉"], "answer": 0, "exp": "According to the conventional rule, the symbol of a proper subset is ⊂."},
  {"q": "If A = {x : x is a factor of 6} and B = {x : x is a multiple of 3 and x ≤ 6}, which of the following is A \\ B?", "options": ["{1, 2, 3}", "{1, 2, 3, 6}", "{1, 2}", "{1, 3}"], "answer": 2, "exp": "A = {1, 2, 3, 6}\nB = {3, 6}\n∴ A \\ B = {1, 2, 3, 6} \\ {3, 6}\nA \\ B = {1, 2}"},
  {"q": "If the elements of two or more sets are the same, they are called—", "options": ["equality of sets", "inequality of sets", "difference of sets", "empty set"], "answer": 0, "exp": "If the elements of two or more sets are the same, they are called equality of sets."},
  {"q": "Which of the following is the complement of set B?", "options": ["B′ = U \\ B", "B′ = B \\ U", "B′ = U ∪ B", "B′ = U ∩ B"], "answer": 0, "exp": "The complement of set B is B′ = U \\ B."},
  {"q": "If U = {4, 5, 6, 7, 8}, A = {4, 5, 6}, B = {7, 8}, what is the value of A′ ∪ B′?", "options": ["{8, 9}", "{4, 5, 6, 7, 8}", "{4, 5, 6}", "{7, 8}"], "answer": 1, "exp": "A′ = U − A\nA′ = {7, 8}\nB′ = U − B\nB′ = {4, 5, 6}\n∴ A′ ∪ B′ = {7, 8} ∪ {4, 5, 6}\nA′ ∪ B′ = {4, 5, 6, 7, 8}"},
  {"q": "If D = {2, e}, which of the following is P(D)?", "options": ["{{2}, {e}, {2, e}, ∅}", "{{2}, {e}, ∅}", "{2}, {e}", "{2, e}"], "answer": 0, "exp": "D = {2, e}\n∴ P(D) = {{2}, {e}, {2, e}, ∅}"},
  {"q": "How many elements are there in the power set of ∅?", "options": ["3", "2", "0", "1"], "answer": 3, "exp": "The power set of the empty set has 1 element.\n2⁰ = 1"},
  {"q": "If A = {x ∈ N : 13 < x < 17 and x is a prime number}, what is the number of members of P(A)?", "options": ["3", "0", "1", "2"], "answer": 2, "exp": "Here, A = {x ∈ N : 13 < x < 17 and x is a prime number}. That is, the set of all natural prime numbers greater than 13 and smaller than 17. But according to the given condition, there is no prime number greater than 13 and smaller than 17. So, the number of elements of A is n = 0.\nA = ∅\nNumber of members of P(A) = 2⁰\n2⁰ = 1"},
  {"q": "If A = {3, 4, 5}, B = {4, 5, 6}, what is P(A ∩ B)?", "options": ["{{2, 4, 5}, {4}, {5}, ∅}", "{{4}, {5}, ∅}", "{{4, 5}, {4}, {5}}", "{{4, 5}, {4}, {5}, ∅}"], "answer": 0, "exp": "A ∩ B = {3, 4, 5} ∩ {4, 5, 6}\nA ∩ B = {4, 5}\n∴ P(A ∩ B) = {{2, 4, 5}, {4}, {5}, ∅}"},
  {"q": "If P = {1}, Q = {2, 3} and R = {3, 4}, what is the value of P × (Q ∩ R)?", "options": ["{(1, 2)}", "{(1, 2, 3, 4)}", "{(1, 2), (1, 3), (1, 4)}", "{(1, 3)}"], "answer": 3, "exp": "Q ∩ R = {2, 3} ∩ {3, 4}\nQ ∩ R = {3}\n∴ P × (Q ∩ R) = {1} × {3}\nP × (Q ∩ R) = {(1, 3)}"},
  {"q": "If A = {2, 3, 4} and B = {1, 3}, then —\ni. A ∩ B = {3}\nii. A \\ B = {2, 4}\niii. The number of elements of (A × B) is 5.\nWhich of the following is correct?", "options": ["i, ii and iii", "ii and iii", "i and iii", "i and ii"], "answer": 3, "exp": "So, the correct answer is i and ii.\nA ∩ B = {3} (correct)\nA \\ B = {2, 4} (correct)\nNumber of elements of (A × B) = 3 × 2\n3 × 2 = 6 (wrong)"},
  {"q": "If M = {x ∈ N : 1 ≤ x < 6}, then —\ni. The number of elements of set M is 5\nii. The number of proper subsets of set M is 32\niii. There are 3 prime numbers in set M.\nWhich of the following is correct?", "options": ["ii and iii", "i, ii and iii", "i and ii", "i and iii"], "answer": 3, "exp": "So, the correct answer is i and iii.\nM = {1, 2, 3, 4, 5}\nNumber of elements = 5 (correct)\nNumber of proper subsets = 2⁵ − 1\n2⁵ − 1 = 32 (wrong)\nThe prime numbers are {2, 3, 5}, that is, 3 in number (correct)"},
  {"q": "If A = {x ∈ N : 1 ≤ x ≤ 5}, what is the number of elements of P(A)?", "options": ["16", "8", "32", "64"], "answer": 2, "exp": "Here, the number of elements of the set is n = 5. We know that the number of elements of a power set is 2ⁿ.\nA = {x ∈ N : 1 ≤ x ≤ 5}\nA = {1, 2, 3, 4, 5}\n∴ Number of elements of P(A) = 2⁵\n2⁵ = 32"},
  {"q": "If P ∩ Q = ∅, then P and Q are mutually —", "options": ["intersection", "universal set", "subset", "disjoint set"], "answer": 3, "exp": "If there is no common element between two sets, then the two sets are mutually disjoint sets. So, if P ∩ Q = ∅, then P and Q are mutually disjoint sets."},
  {"q": "What is A ∩ B in the set-builder method?", "options": ["{x : x ∈ A and x ∈ B}", "{x : x ∈ A or x ∈ B}", "{x : x ∈ A and x ∉ B}", "{x : x ∉ A and x ∉ B}"], "answer": 0, "exp": "By the set-builder method, A ∩ B = {x : x ∈ A and x ∈ B}."},
  {"q": "The set formed by taking all the elements of two or more sets is called —", "options": ["difference of sets", "empty set", "complement of a set", "union"], "answer": 3, "exp": "A set formed by taking all the elements of two or more sets is called the union."},
  {"q": "Which of the following is true for the shaded part?", "options": ["A ∩ B", "A ∪ B", "A \\ B", "B \\ A"], "answer": 0, "exp": "", "diagram": "venn"},
  {"q": "If the number of elements of P(A) is 1/2⁻²ⁿ, what is the number of elements of A?", "options": ["2ⁿ", "2²ⁿ", "n", "2n"], "answer": 3, "exp": "We know that if the number of elements of a set is m, then the number of elements of its power set is 2ᵐ. By the laws of indices, 1/2⁻²ⁿ = 2²ⁿ. Since the number of elements of the power set is 2²ⁿ, the number of elements of the original set A is 2n.\nNumber of elements of P(A) = 1/2⁻²ⁿ\n1/2⁻²ⁿ = 2²ⁿ"},
  {"q": "If A = {1, 3, 5, 7, 9}, B = {5, 7}, which of the following is the number of elements of P(A − B)?", "options": ["3", "4", "8", "16"], "answer": 2, "exp": "A = {1, 3, 5, 7, 9}, B = {5, 7}\nA − B = {1, 3, 9}\nNumber of elements of (A − B) is 3\nNumber of elements of P(A − B) = 2³\n2³ = 8"},
  {"q": "If U is the universal set and set A is a subset of U, then mathematically Aᶜ = what?", "options": ["U + 1", "U \\ A²", "U + A²", "U \\ A"], "answer": 3, "exp": "If U is the universal set and set A is a subset of U, then the set formed by all the elements outside A is called the complement of set A. The complement of A is denoted by Aᶜ or A′.\nAᶜ = U \\ A"},
 ]},
{ id:"chem-ssc-1", cls:"10", subject:"Chemistry", title:"SSC Chemistry — Set 1", desc:"Concepts of Chemistry. English Version.",
  questions:[
  {q:"Who is called the father of modern chemistry? Or, which scientist is called the father of modern chemistry?",options:["Niels Bohr","Lavoisier","Democritus","Jabir ibn Hayyan"],answer:1,exp:"Antoine Lavoisier began the practice of chemistry to uncover the true mystery of chemistry, so he is called the father of modern chemistry. Jabir ibn Hayyan is the father of chemistry (not modern); Democritus gave the idea of the atom."},
  {q:"Which metal was first used by humans in ancient times?",options:["Copper","Gold","Silver","Tin"],answer:0,exp:"According to the information found so far, the first metal used by humans is copper. Gold, silver, tin and iron have been used since ancient times, but they were not the first."},
  {q:"Which element is present in wax? Or, which element is present in wax along with carbon?",options:["Chlorine","Hydrogen","Oxygen","Nitrogen"],answer:1,exp:"Wax is a hydrocarbon, that is, a compound of carbon and hydrogen. So in wax, along with carbon, the element hydrogen is present."},
  {q:"According to the information found so far, the first metal used is —",options:["Au","Cu","Ag","Sn"],answer:1,exp:"The first metal used is copper, whose symbol is Cu. Au = gold, Ag = silver, Sn = tin."},
  {q:"What is present in raw mango?",options:["Succinic acid","Citric acid","Tartaric acid","Lactic acid"],answer:0,exp:"Raw mango contains organic acids like succinic acid and maleic acid, so raw mango is sour."},
  {q:"Which element is present in kerosene?",options:["Carbon","Chlorine","Oxygen","Nitrogen"],answer:0,exp:"The main ingredient of kerosene is hydrocarbon, which is formed of carbon (C) and hydrogen (H). Among the options, only carbon is present in kerosene."},
  {q:"Raw mango contains various kinds of organic acids. When the mango ripens, what is created from these acids?",options:["Glucose and fructose","Sugar","Carbohydrate","Cellulose"],answer:0,exp:"The organic acids of raw mango (succinic, maleic) are converted into glucose and fructose by chemical change when the mango ripens. So ripe mango tastes sweet."},
  {q:"In which ingredient is cellulose present?",options:["Polythene","Table salt","Urea","Bamboo"],answer:3,exp:"Bamboo, sugarcane bagasse, etc. contain cellulose in large amounts; paper is made from these. Polythene is a polymer (from ethylene), table salt is NaCl, urea is a fertilizer — these do not contain cellulose."},
  {q:"What is present in paper?",options:["Fructose","Glucose","Starch","Cellulose"],answer:3,exp:"The main ingredient of paper is cellulose. Paper is made by chemically processing the cellulose of bamboo and sugarcane bagasse. Glucose, fructose and starch are not ingredients of paper."},
  {q:"What is the cause of death of people in olautha or cholera disease?",options:["Excessive sweating","Shortage of water in the body","Fever","Deficiency of table salt"],answer:1,exp:"Most of a living being's body is water. In cholera (olautha) disease, diarrhoea and vomiting expel a large amount of water from the body, causing a shortage of water (dehydration). This dehydration is the main cause of death in cholera."},
 ]},{ id:"ict-ssc-1", cls:"10", subject:"ICT", title:"SSC ICT — Set 1", desc:"Chapter 1: ICT and Our Bangladesh. English Version.",
  questions:[
  {q:"What is the unwritten rule of the new world?",options:["Globalization","Communication skill","Creativity","Internationalism"],answer:3,exp:""},
  {q:"Which type of wave did scientist Jagadish Chandra Bose use to send messages without wires?",options:["Small","Wireless","Very small (1895)","Ultraviolet"],answer:2,exp:""},
  {q:"Using which protocol was Arpanet born?",options:["http protocol","TCP/ IP protocl","Internet protocol","Server protocol"],answer:2,exp:""},
  {q:"Which organization made the MS-DOS operating system?",options:["Canonical","Apple","Microsoft","HP"],answer:2,exp:""},
  {q:"When was MS-DOS developed?",options:["In 1981","In 1982","In 1983","In 1984"],answer:0,exp:""},
  {q:"Which operating system is used in most of the computers in the world?",options:["Windows","Linux","MAC","Unix"],answer:0,exp:""},
  {q:"Who implemented information management using http?",options:["Mark Zukerberk","Tim Berners Lee","William Henry Gates","Steve Wozaniak"],answer:1,exp:""},
  {q:"Ada Lovelace- i. Daughter of the poet Lord Byron ii. Pioneer of the concept of programming iii. Met Charles Babbage in 1833 Which of the following is correct?",options:["i and ii","i and iii","ii and iii","i, ii and iii"],answer:3,exp:""},
  {q:"Due to the digitization of information, how much percent less time is taken in decision-making?",options:["50–60","60–70","80–90","90–100"],answer:2,exp:""},
  {q:"As a result of using information and communication technology in government and private work at present- i. Service is available in a short time ii. The quality of service has improved iii. Service is available even on holidays Which of the following is correct?",options:["i and ii","i and iii","ii and iii","i, ii and iii"],answer:3,exp:""},
 ]},{id:"bangla-1st-set-a",cls:"10",subject:"Bangla",title:"বাংলা ১ম পত্র — Set-A",desc:"SSC Model Test 2027 — গদ্য ও উপন্যাস",
  questions:[
  {"q":"কোনটি বঙ্কিমচন্দ্র চট্টোপাধ্যায়ের প্রকাশিত প্রথম বাংলা উপন্যাস?","options":["কপালকুণ্ডলা","দুর্গেশনন্দিনী","মৃণালিনী","বিষবৃক্ষ"],"answer":1,"exp":""},
  {"q":"'প্রত্যুপকার' গল্পে কয়জন মহৎ ব্যক্তির কাহিনি বর্ণিত আছে?","options":["একজন","তিনজন","দুজন","চারজন"],"answer":2,"exp":""},
  {"q":"'নিরীহ বাঙালি' প্রবন্ধ অনুসারে, আমাদের অন্যতম ব্যবসায় কোনটি?","options":["পান বিক্রয়","বাণিজ্য","ধান বিক্রয়","কাপড় বিক্রয়"],"answer":0,"exp":""},
  {"q":"'সাহিত্যচর্চার জন্য চাই ____।'","options":["অর্থ","অবসর","ধৈর্য","লাইব্রেরি"],"answer":3,"exp":""},
  {"q":"গ্রামে দুই-চারটি অকর্মণ্য সরকারি লোক প্রয়োজন, কারণ-\n(i) কাজের পারদর্শী বলে\n(ii) বাড়ি পাহারার জন্য\n(iii) কাজে-কর্মে একজন কম পড়লে হাতের কাছে পাওয়া যায়\nনিচের কোনটি সঠিক?","options":["i","ii","iii","i, iii"],"answer":2,"exp":""},
  {"q":"কে মেমনসিংহ গীতিকা সংগ্রহ করেছিলেন?","options":["ঈশ্বরচন্দ্র বিদ্যাসাগর","ড. দীনেশচন্দ্র সেন","বঙ্কিমচন্দ্র চট্টোপাধ্যায়","রবীন্দ্রনাথ ঠাকুর"],"answer":1,"exp":""},
  {"q":"আন্দোলনের (জুলাই আন্দোলন) সূচনা হয়েছিল কোন দাবি নিয়ে?","options":["ভোটাধিকার","শিক্ষা সংস্কার","কোটা সংস্কার","বেতন বৃদ্ধি"],"answer":2,"exp":""},
  {"q":"কার বাঁ পায়ের টিবিয়া ফেবুলা দুইখণ্ড ছোট ছিল?","options":["তপুর","রেণুর","অপুর","কাঙালীর"],"answer":0,"exp":""},
  {"q":"নিচের উদ্দীপকের আলোকে পরবর্তী দুইটি প্রশ্নের উত্তর দাও:\nহায় হায় অনুপাপ! এর কী আর প্রায়শ্চিত্ত আছে? কায়েতের ছেলে সাপুরের মেয়ের হাতে অন্ন নিল। বলি, কলি কী তবে সত্যিই উলটাইতে বসিলো!\nউপরের ঘটনাতে 'অভাগীর স্বর্গ' গল্পের কোন দিকটি প্রকাশ পায়?","options":["দারিদ্র্য","মানবিকতা","সাম্প্রদায়িকতা","জাতিভেদ"],"answer":3,"exp":""},
  {"q":"নিচের উদ্দীপকের আলোকে পরবর্তী দুইটি প্রশ্নের উত্তর দাও:\nহায় হায় অনুপাপ! এর কী আর প্রায়শ্চিত্ত আছে? কায়েতের ছেলে সাপুরের মেয়ের হাতে অন্ন নিল। বলি, কলি কী তবে সত্যিই উলটাইতে বসিলো!\nযে উক্তিতে সাদৃশ্যপূর্ণ উক্ত দিকটি প্রতিফলিত হয়েছে-\n(i) দলের মড়ার কাঠ কি হবে শুনি?\n(ii) কলা কয়ে না কেটো পাত, তাতেই কাপড় তাতেই ভাত\n(iii) সব ব্যাটারাই এখন বামুন-কায়েত হতে চায়\nনিচের কোনটি সঠিক?","options":["i","i, ii","i, iii","i, ii, iii"],"answer":2,"exp":""},
  {"q":"মমতাদি ফেরিওয়ালার কাছ থেকে কয়টি লেবু কিনেছিল?","options":["একটি","দুইটি","তিনটি","চারটি"],"answer":1,"exp":""},
  {"q":"আলী ইবনে আব্বাস কোন স্থানে আশ্রয় নিয়েছিলেন?","options":["মদিনায়","তায়েফে","ডেমাক্স","কলকাতা"],"answer":2,"exp":""},
  {"q":"সুভা শয়নগৃহ হতে বের হয়ে কোথায় শশপাশায় লুটিয়ে পড়েছিল?","options":["নদীতটে","উঠানে","ঘরের ভেতরে","বাগানে"],"answer":0,"exp":""},
  {"q":"কে শেষ পর্যন্ত হজরতের মৃত্যুশয্যার পাশে ছিলেন?","options":["আলী (রা.)","ওমর (রা.)","উসমান (রা.)","আবুবকর (রা.)"],"answer":3,"exp":""},
  {"q":"জাতীয় ইতিহাসে বীরদের কোনো মৃত্যু নেই কারণ-\n(i) আত্মত্যাগের আদর্শের জন্য\n(ii) ভবিষ্যৎ প্রজন্মের প্রেরণা জোগানোর জন্য\n(iii) আত্ম-অহমিকার জন্য\nনিচের কোনটি সঠিক?","options":["i, ii","i, iii","ii, iii","i, ii, iii"],"answer":0,"exp":""},
  {"q":"'ফুলের বিবাহ' গল্পে 'আজি কালি ফুটিবে'- উক্তিটি কার?","options":["কুসুমলতা","মমতাদি","ভ্রমর","সুভা"],"answer":2,"exp":""},
  {"q":"'উপেক্ষিত শক্তির উদ্বোধন' প্রবন্ধে কাদের উপর আমাদের দেশ আশা শক্তি নির্ভর করছে?","options":["শিক্ষিত সমাজ","ছোটলোক সম্প্রদায়","ধনী সম্প্রদায়","রাজনীতিবিদগণ"],"answer":1,"exp":""},
  {"q":"কখন থেকে আন্দোলন গণআন্দোলনে রূপ নিতে শুরু করে?","options":["জুলাইয়ের তৃতীয় সপ্তাহ","জুলাইয়ের প্রথম সপ্তাহ","জুনের শেষ সপ্তাহ","আগস্টের প্রথম সপ্তাহ"],"answer":0,"exp":""},
  {"q":"নিচের উদ্দীপকের আলোকে পরবর্তী দুইটি প্রশ্নের উত্তর দাও:\nঅ্যালোভেরা বর্তমানে বহুল পরিচিত ঔষধি গুণসম্পন্ন উদ্ভিদ। এতে রোগ-প্রতিরোধের গুণ রয়েছে। বর্তমানে স্বাস্থ্য সচেতন মানুষ এর শরবত খেয়ে থাকে। অ্যালোভেরার উপকারী উপাদানের জন্য একে রূপচর্চাতেও ব্যবহার করা হয়। বাড়িতে সৌন্দর্য বর্ধনের জন্যও অ্যালোভেরা বেশ পরিচিত।\n'নিমগাছ' গল্পের কোন দিকটি উদ্দীপকে অনুপস্থিত?","options":["উপকারিতা","ছায়া প্রদান","ঔষধিগুণ","প্রতীকী ব্যঞ্জনা"],"answer":3,"exp":""},
  {"q":"নিচের উদ্দীপকের আলোকে পরবর্তী দুইটি প্রশ্নের উত্তর দাও:\nঅ্যালোভেরা বর্তমানে বহুল পরিচিত ঔষধি গুণসম্পন্ন উদ্ভিদ। এতে রোগ-প্রতিরোধের গুণ রয়েছে। বর্তমানে স্বাস্থ্য সচেতন মানুষ এর শরবত খেয়ে থাকে। অ্যালোভেরার উপকারী উপাদানের জন্য একে রূপচর্চাতেও ব্যবহার করা হয়। বাড়িতে সৌন্দর্য বর্ধনের জন্যও অ্যালোভেরা বেশ পরিচিত।\nনিমগাছ ও অ্যালোভেরা উভয়ের ক্ষেত্রে প্রযোজ্য-\n(i) ছায়াপ্রদায়ী\n(ii) স্বাস্থ্যের জন্য উপকারী\n(iii) ঔষধি গুণ সম্পন্ন\nনিচের কোনটি সঠিক?","options":["i, ii","i, iii","ii, iii","i, ii, iii"],"answer":2,"exp":""},
  {"q":"'প্রবাস বন্ধু' রচনায় উল্লিখিত আবদুর রহমানের উচ্চতা কত?","options":["পাঁচ ফুট ছয় ইঞ্চি","ছয় ফুট চার ইঞ্চি","ছয় ফুট দুই ইঞ্চি","পাঁচ ফুট আট ইঞ্চি"],"answer":1,"exp":""},
  {"q":"'বই পড়া' প্রবন্ধ অনুসারে সাহিত্যচর্চায় পেশাগত ফললাভ হয় না এইটা পেশাদারদের-","options":["মহাগুণ","মহাসৌভাগ্য","মহাব্যাধি","মহাপাপ"],"answer":2,"exp":""},
  {"q":"'নিরীহ বাঙালি' প্রবন্ধে উল্লিখিত, বাঙালির গুণের কথা লিখিতে কোন ধরনের লেখকের প্রয়োজন?","options":["অন্ধত্ব","কবি","দার্শনিক","ঐতিহাসিক"],"answer":0,"exp":""},
  {"q":"মমতাদির বাড়ি কোন স্থানে?","options":["কলকাতা","রংপুর","ঢাকার উত্তরায়","জীবনময়ের গলি"],"answer":3,"exp":""},
  {"q":"'মানুষ মুহম্মদ (স.)' রচনার মূল শিক্ষা হলো-\n(i) নৈতিকতা\n(ii) মানবিকতা\n(iii) সাম্প্রদায়িকতা\nনিচের কোনটি সঠিক?","options":["i, ii","ii, iii","i, iii","i, ii, iii"],"answer":0,"exp":""},
  {"q":"'রাইফেল চালাতে পার' কাকে জিজ্ঞেস করা হয়েছে?","options":["তপুকে","রেণুকে","আবদুর রহমানকে","কাঙালীকে"],"answer":2,"exp":""},
  {"q":"'উপেক্ষিত শক্তির উদ্বোধন' প্রবন্ধের প্রাবন্ধিক নিচের কোনটির বিরুদ্ধে অবস্থান করেছেন?","options":["অশিক্ষা ও দারিদ্র্যের","জাতি, ধর্ম ও সমাজভেদের","সাম্প্রদায়িকতার","অন্ধবিশ্বাসের"],"answer":1,"exp":""},
  {"q":"যখন ফুটবল, ব্যাটবলের নাম কেউ জানত না তখন কোন খেলার ধুম ছিল?","options":["কপাটি","ফুটবল","ব্যাটবল","কাবাডি"],"answer":0,"exp":""},
  {"q":"নিচের উদ্দীপকের আলোকে পরবর্তী দুইটি প্রশ্নের উত্তর দাও:\nছোট রিমন ও তার বোন রিতা গ্রামের মাঠে-ঘাটে ঘুরে বেড়ায়। সারাদিন অবিরাম খেলাধুলা ও গোক চড়িয়ে তাদের দিন কেটে যায়। তারা প্রকৃতির সৌন্দর্য উপভোগ করে এবং নতুন কিছু দেখলে তা জানার চেষ্টা করে।\nউদ্দীপকের কোন বৈশিষ্ট্যটি 'আম-আঁটির ভেঁপু' গল্পের মূল চরিত্রের সঙ্গে সবচেয়ে বেশি সাদৃশ্যপূর্ণ?","options":["দারিদ্র্য","বিলাসিতা","কৌতূহল","প্রকৃতিঘনিষ্ঠতা"],"answer":3,"exp":""},
  {"q":"নিচের উদ্দীপকের আলোকে পরবর্তী দুইটি প্রশ্নের উত্তর দাও:\nছোট রিমন ও তার বোন রিতা গ্রামের মাঠে-ঘাটে ঘুরে বেড়ায়। সারাদিন অবিরাম খেলাধুলা ও গোক চড়িয়ে তাদের দিন কেটে যায়। তারা প্রকৃতির সৌন্দর্য উপভোগ করে এবং নতুন কিছু দেখলে তা জানার চেষ্টা করে।\n'আম-আঁটির ভেঁপু' গল্পের অপু ও উদ্দীপকের রিমন এবং রিতার চরিত্র সম্পর্কে বলা যায়-\n(i) আনন্দপূর্ণ শৈশব\n(ii) বিস্ময়াকুল ও কৌতূহলী\n(iii) বিলাসী জীবনযাপনে অভ্যস্ত\nনিচের কোনটি সঠিক?","options":["i, ii","ii, iii","i, iii","i, ii, iii"],"answer":0,"exp":""}
 ]},
{id:"bangla-1st-set-b",cls:"10",subject:"Bangla",title:"বাংলা ১ম পত্র — Set-B",desc:"SSC Model Test 2027 — গদ্য ও উপন্যাস",
  questions:[
  {"q":"কোনটি বঙ্কিমচন্দ্র চট্টোপাধ্যায়ের উপন্যাস?","options":["দুর্গেশনন্দিনী","কপালকুণ্ডলা","মৃণালিনী","আনন্দমঠ"],"answer":2,"exp":""},
  {"q":"আলী ইবনে আব্বাস কোন খলিফার প্রিয়পাত্র ছিলেন?","options":["আল মামুন","আল আমিন","হারুনুর রশিদ","ওমর"],"answer":0,"exp":""},
  {"q":"'নিরীহ বাঙালি' প্রবন্ধানুসারে কোনটি আমাদের প্রধান ব্যবসায়?","options":["পান বিক্রয়","বাণিজ্য","কৃষি","মৎস্য চাষ"],"answer":1,"exp":""},
  {"q":"যে জাতির জ্ঞানের ভাণ্ডার শূন্য সে জাতির ____ ভাঁড়েও ভবানী।","options":["বিদ্যার","অর্থের","সম্পদের","ধনের"],"answer":3,"exp":""},
  {"q":"'সুভা' গল্পে মা সুভাকে নিজের ত্রুটিস্বরূপ দেখতেন। কারণ-\n(i) পিতা বাণীকণ্ঠ সুভার প্রতি বড়ো বিরক্ত ছিলেন\n(ii) কন্যার অসম্পূর্ণতাকে মাতা নিজের লজ্জার কারণ মনে করেন বলে\n(iii) মাতা পুত্র অপেক্ষা কন্যাকে নিজের অংশরূপে দেখেন বলে\nনিচের কোনটি সঠিক?","options":["i, ii","i, iii","ii, iii","i, ii, iii"],"answer":2,"exp":""},
  {"q":"'পিঁড়োয় বসে পেঁড়োর খবর।' এই প্রবাদ বাক্যটি কোন সময়ের কথা মনে করিয়ে দেয়?","options":["পাড়ুয়া যখন বঙ্গের রাজধানী","সেন আমল","পাল আমল","ব্রিটিশ আমল"],"answer":0,"exp":""},
  {"q":"কারফিউ উপেক্ষা করে ঢাকার কোন পথে মানুষের দেখা মিলত?","options":["ঢাকার দক্ষিণে","ঢাকার পূর্বে","ঢাকার উত্তরায়","ঢাকার পশ্চিমে"],"answer":2,"exp":""},
  {"q":"'একুশের গল্পে' কার হাতে মস্ত প্যাকার্ড ছিল?","options":["রেণু","তপু","অপু","কাঙালী"],"answer":1,"exp":""},
  {"q":"নিচের উদ্দীপকের আলোকে পরবর্তী দুইটি প্রশ্নের উত্তর দাও:\nআফিয়ার মা তিনদিনের জ্বরে মৃত্যুশয্যাগত, মারা যাবার পূর্বে সে ছোট আফিয়ার কাছে তার বাবাকে ডেকে আনার অনুরোধ জানালেন। স্বামী অন্য স্ত্রীকে বিয়ে করে গ্রামান্তর হওয়ার পর কঠিন সংগ্রামের মাধ্যমে ছোট আফিয়াকে নিয়েই তার জীবন। শেষ সময়ে স্বামীর পায়ের ধুলো নিয়ে বিদায় নিলো এই পৃথিবী থেকে।\nআফিয়ার বাবার সাথে কোন চরিত্রটি সাদৃশ্যপূর্ণ?","options":["কাঙালী","তপু","আবদুর রহমান","রশিদ"],"answer":3,"exp":""},
  {"q":"নিচের উদ্দীপকের আলোকে পরবর্তী দুইটি প্রশ্নের উত্তর দাও:\nআফিয়ার মা তিনদিনের জ্বরে মৃত্যুশয্যাগত, মারা যাবার পূর্বে সে ছোট আফিয়ার কাছে তার বাবাকে ডেকে আনার অনুরোধ জানালেন। স্বামী অন্য স্ত্রীকে বিয়ে করে গ্রামান্তর হওয়ার পর কঠিন সংগ্রামের মাধ্যমে ছোট আফিয়াকে নিয়েই তার জীবন। শেষ সময়ে স্বামীর পায়ের ধুলো নিয়ে বিদায় নিলো এই পৃথিবী থেকে।\n'আফিয়া ও কাঙালি যেন একই সুরে বাঁধা।'- এই বাক্যে প্রকাশ পেয়েছে-\n(i) বাবার আদর বঞ্চিত সংগ্রামপূর্ণ জীবন\n(ii) উভয়েই খেলতে পছন্দ করে\n(iii) মায়ের জ্বরে ভুগে মারা যাওয়া\nনিচের কোনটি সঠিক?","options":["i, ii","ii, iii","i, iii","i, ii, iii"],"answer":2,"exp":""},
  {"q":"মমতাদির বয়স কত?","options":["তেইশ","বিশ","পঁচিশ","ত্রিশ"],"answer":0,"exp":""},
  {"q":"খলিফা আল মামুন এর সময়ে কোন স্থানের শাসক পদচ্যুত হয়েছিলেন?","options":["কলকাতা","মদিনা","দামেক্ষ","রংপুর"],"answer":2,"exp":""},
  {"q":"সুভা কোথায় বসে প্রতাপকে মাছ ধরায় সঙ্গ দিত?","options":["নদীতটে","তেঁতুলতলায়","উঠানে","বাগানে"],"answer":1,"exp":""},
  {"q":"কোথায় সত্য প্রচার করতে গিয়ে হজরত মুহম্মদ (স.) ভীষণ পরীক্ষার সম্মুখীন হয়েছিলেন?","options":["মক্কায়","মদিনায়","দামেক্ষে","তায়েফে"],"answer":3,"exp":""},
  {"q":"তপু চরিত্রটি-\n(i) রেণুর স্বামী\n(ii) স্বল্পবান\n(iii) প্রাগোচ্ছল\nনিচের কোনটি সঠিক?","options":["i, ii","ii, iii","i, iii","i, ii, iii"],"answer":3,"exp":""},
  {"q":"'এই যে মালা গেঁথেছি'- উক্তিটি কার?","options":["কুসুমলতার","ভ্রমরের","মমতাদির","সুভার"],"answer":0,"exp":""},
  {"q":"কাদেরকে উপেক্ষা করে চলায় আমাদের এত অধঃপতন?","options":["ধনীদের","শিক্ষিতদের","সতিকার মানুষদের","রাজনীতিবিদদের"],"answer":2,"exp":""},
  {"q":"জনতা কখন গণভবনে পৌঁছে যায়?","options":["সকাল নাগাদ","দুপুর নাগাদ","বিকেল নাগাদ","সন্ধ্যা নাগাদ"],"answer":1,"exp":""},
  {"q":"নিচের উদ্দীপকের আলোকে পরবর্তী দুইটি প্রশ্নের উত্তর দাও:\nঅ্যালোভেরা বর্তমানে বহুল পরিচিত ঔষধি গুণসম্পন্ন উদ্ভিদ। এতে রোগ-প্রতিরোধের গুণ রয়েছে। বর্তমানে স্বাস্থ্য সচেতন মানুষ এর শরবত খেয়ে থাকে। অ্যালোভেরার উপকারী উপাদানের জন্য একে রূপচর্চাতেও ব্যবহার করা হয়। বাড়িতে সৌন্দর্য বর্ধনের জন্যও অ্যালোভেরা বেশ পরিচিত।\n'নিমগাছ' গল্পের কোন দিকটি উদ্দীপকে অনুপস্থিত?","options":["উপকারিতা","ছায়া প্রদান","ঔষধিগুণ","প্রতীকী ব্যঞ্জনা"],"answer":3,"exp":""},
  {"q":"নিচের উদ্দীপকের আলোকে পরবর্তী দুইটি প্রশ্নের উত্তর দাও:\nঅ্যালোভেরা বর্তমানে বহুল পরিচিত ঔষধি গুণসম্পন্ন উদ্ভিদ। এতে রোগ-প্রতিরোধের গুণ রয়েছে। বর্তমানে স্বাস্থ্য সচেতন মানুষ এর শরবত খেয়ে থাকে। অ্যালোভেরার উপকারী উপাদানের জন্য একে রূপচর্চাতেও ব্যবহার করা হয়। বাড়িতে সৌন্দর্য বর্ধনের জন্যও অ্যালোভেরা বেশ পরিচিত।\nনিমগাছ ও অ্যালোভেরা উভয়ের ক্ষেত্রে প্রযোজ্য-\n(i) ছায়াপ্রদায়ী\n(ii) স্বাস্থ্যের জন্য উপকারী\n(iii) ঔষধি গুণ সম্পন্ন\nনিচের কোনটি সঠিক?","options":["i, ii","i, iii","ii, iii","i, ii, iii"],"answer":2,"exp":""},
  {"q":"কাবুল শহরে নিশাচর হতে হলে কিসের প্রয়োজন?","options":["হাতিয়ার","অর্থ","সাহস","পরিচয়পত্র"],"answer":0,"exp":""},
  {"q":"'বই পড়া' প্রবন্ধানুসারে, 'আমরা সাহিত্যের ____ উপভোগ করতে প্রস্তুত নই।'","options":["জ্ঞান","আনন্দ","রস","শিক্ষা"],"answer":2,"exp":""},
  {"q":"কৃষিবিভাগের কার্য করা অপেক্ষা কোনটি করা সহজ?","options":["শরীর চর্চা","মস্তিষ্ক উর্বর","পড়াশোনা","ব্যবসা"],"answer":1,"exp":""},
  {"q":"মমতাদি গল্পে কোন ঋতুর উল্লেখ আছে?","options":["গ্রীষ্মকাল","বর্ষাকাল","বসন্তকাল","শীতকাল"],"answer":3,"exp":""},
  {"q":"মুহম্মদ (স.)-এর যে গুণাবলি বিশ্বের সমগ্র মানুষের জন্য অনুকরণীয়-\n(i) কল্যাণচিন্তা\n(ii) ত্যাগ\n(iii) সাধনা\nনিচের কোনটি সঠিক?","options":["i, iii","ii, iii","i, ii","i, ii, iii"],"answer":3,"exp":""},
  {"q":"'প্রবাস বন্ধু' ভ্রমণকাহিনিতে বরফ কোথা থেকে আনা হয়?","options":["পাগমান পাহাড়","হিমালয়","পামির","হিন্দুকুশ"],"answer":0,"exp":""},
  {"q":"'উপেক্ষিত শক্তির উদ্বোধন' প্রবন্ধে কোন শক্তির গুরুত্ব তুলে ধরা হয়েছে?","options":["অর্থশক্তি","পেশীশক্তি","জনশক্তি","রাষ্ট্রশক্তি"],"answer":2,"exp":""},
  {"q":"'আলাউদ্দিনের আশ্চর্য প্রদীপ' কোথাকার উপন্যাসের চিন্তাকর্ষক গল্প?","options":["ভারতীয়","আরব্য","পারস্য","চীনা"],"answer":1,"exp":""},
  {"q":"নিচের উদ্দীপকের আলোকে পরবর্তী দুইটি প্রশ্নের উত্তর দাও:\nপাড়াগাঁয়ের এক দরিদ্র পরিবারের মেয়ে সীমা। ডানপিটে স্বভাবের সীমা সারাদিন বনে-জঙ্গলে ঘুরে বেড়ায়। গাছ থেকে ফল পেড়ে, ফুল দিয়ে মালা বানিয়ে গোক চড়িয়ে আর অবিরাম খেলাধুলার মাঝেই দিন কাটে তার। বনে-বনে ঘুরে বেড়াতেই তার সুখ।\nউদ্দীপকের সাথে সাদৃশ্যপূর্ণ গল্পটি কোন উপন্যাসের অংশ বিশেষ?","options":["দুর্গেশনন্দিনী","মৃণালিনী","কপালকুণ্ডলা","পথের পাঁচালী"],"answer":3,"exp":""},
  {"q":"নিচের উদ্দীপকের আলোকে পরবর্তী দুইটি প্রশ্নের উত্তর দাও:\nপাড়াগাঁয়ের এক দরিদ্র পরিবারের মেয়ে সীমা। ডানপিটে স্বভাবের সীমা সারাদিন বনে-জঙ্গলে ঘুরে বেড়ায়। গাছ থেকে ফল পেড়ে, ফুল দিয়ে মালা বানিয়ে গোক চড়িয়ে আর অবিরাম খেলাধুলার মাঝেই দিন কাটে তার। বনে-বনে ঘুরে বেড়াতেই তার সুখ।\nউদ্দীপকের সীমা চরিত্রের সাথে উক্ত গল্পের প্রধান চরিত্র যেদিক থেকে সাদৃশ্যপূর্ণ-\n(i) চঞ্চল\n(ii) শান্ত\n(iii) প্রকৃতিঘনিষ্ঠ\nনিচের কোনটি সঠিক?","options":["i, ii","ii, iii","i, iii","i, ii, iii"],"answer":2,"exp":""}
 ]},
{id:"bangla-1st-set-c",cls:"10",subject:"Bangla",title:"বাংলা ১ম পত্র — Set-C",desc:"SSC Model Test 2027 — গদ্য ও উপন্যাস",
  questions:[
  {"q":"দানশীলতার জন্য 'দয়ার সাগর' নামে পরিচিত কে?","options":["বঙ্কিমচন্দ্র চট্টোপাধ্যায়","ঈশ্বরচন্দ্র বিদ্যাসাগর","দীনেশচন্দ্র সেন","রবীন্দ্রনাথ ঠাকুর"],"answer":1,"exp":""},
  {"q":"'ফুলের বিবাহ' গল্পে, কোন মাসকে বিবাহের মাস বলা হয়েছে?","options":["বৈশাখ","জ্যৈষ্ঠ","আষাঢ়","ফাল্গুন"],"answer":0,"exp":""},
  {"q":"শিল্পকার্যে পারদর্শী হওয়া অপেক্ষা কোনটি সহজ?","options":["M.A পাস","ডাক্তার হওয়া","B.Sc পাস","শিক্ষক হওয়া"],"answer":2,"exp":""},
  {"q":"'____ যে শিক্ষার সর্বপ্রধান অঙ্গ সে বিষয়ে কোনো সন্দেহ নেই।'","options":["বিজ্ঞানচর্চা","গণিতচর্চা","ইতিহাসচর্চা","সাহিত্যচর্চা"],"answer":3,"exp":""},
  {"q":"সুভার বয়স বেড়ে ওঠার প্রমাণ পাওয়া যায় সুভার-\n(i) নিজেকে অনুভব করতে পারা\n(ii) নূতন অনির্বচনীয় চেতনাশক্তিতে অন্তর পরিপূর্ণ হওয়া\n(iii) নির্জন দ্বিপ্রহরের মতো শব্দহীন এবং সঙ্গীহীন\nনিচের কোনটি সঠিক?","options":["i, ii","i, iii","ii, iii","i, ii, iii"],"answer":3,"exp":""},
  {"q":"'ঠাকুরমার ঝুলি' কে রচনা করেন?","options":["দক্ষিণারঞ্জন মিত্র মজুমদার","উপেন্দ্রকিশোর রায়চৌধুরী","সুকুমার রায়","ঈশ্বরচন্দ্র বিদ্যাসাগর"],"answer":0,"exp":""},
  {"q":"বাংলাদেশের ক্যালেন্ডার ২০২৪ এর কোন মাসে থেমে গেছে?","options":["জুন","জুলাই","আগস্ট","জানুয়ারি"],"answer":1,"exp":""},
  {"q":"কার এককালে মিলিটারিতে যাবার শখ ছিল?","options":["অপুর","রেণুর","তপুর","কাঙালীর"],"answer":2,"exp":""},
  {"q":"নিচের উদ্দীপকের আলোকে পরবর্তী দুইটি প্রশ্নের উত্তর দাও:\nক্লান্ত এক সন্ধ্যায় রমেশ তার বাবার সংস্কার সম্পন্ন করলো বিষণ্ণ মনে। মৃত্যুর আগে বাবা রমেশকে চন্দনের চিতায় দাহ করতে বলে গিয়েছিল। শূদ্র হওয়ার কারণে সে তার বাবার শেষ ইচ্ছা পূরণ করতে সক্ষম হলো না।\nউপরের ঘটনাটির সাথে কোন গল্পের মিল পাওয়া যায়?","options":["একুশের গল্প","সুভা","মমতাদি","অভাগীর স্বর্গ"],"answer":3,"exp":""},
  {"q":"নিচের উদ্দীপকের আলোকে পরবর্তী দুইটি প্রশ্নের উত্তর দাও:\nক্লান্ত এক সন্ধ্যায় রমেশ তার বাবার সংস্কার সম্পন্ন করলো বিষণ্ণ মনে। মৃত্যুর আগে বাবা রমেশকে চন্দনের চিতায় দাহ করতে বলে গিয়েছিল। শূদ্র হওয়ার কারণে সে তার বাবার শেষ ইচ্ছা পূরণ করতে সক্ষম হলো না।\nরমেশের বিষণ্ণতার মাঝে উক্ত গল্পের সমাজের যে দিকটি ফুটে উঠেছে-\n(i) জাতির বৈষম্য\n(ii) বর্ণ-ধর্মের বৈষম্য\n(iii) বয়সজনিত বৈষম্য\nনিচের কোনটি সঠিক?","options":["i, ii","ii, iii","i, iii","i, ii, iii"],"answer":0,"exp":""},
  {"q":"মমতাদি কত টাকা মাইনে আশা করেছিল?","options":["১০ টাকা","১২ টাকা","১৫ টাকা","২০ টাকা"],"answer":1,"exp":""},
  {"q":"আলী ইবনে আব্বাসের নিকট পৃথিবীর কোন স্থানটি সর্বাপেক্ষা প্রিয়?","options":["ডেমাক্স","মদিনা","তায়েফ","কলকাতা"],"answer":0,"exp":""},
  {"q":"সুভা মনে মনে কোথাকার রাজকন্যা হতে চেয়েছিল?","options":["স্বর্গের","রাজপ্রাসাদের","পাতালপুরীর","পরীর দেশের"],"answer":2,"exp":""},
  {"q":"মক্কা হতে কোথায় হিজরতের পথে পরহিতব্রতী দম্পতির কুটিরে হজরত মুহম্মদ (স.) আশ্রয় নিয়েছিলেন?","options":["তায়েফে","মক্কায়","দামেক্ষে","মদিনায়"],"answer":3,"exp":""},
  {"q":"তপু চরিত্রটি-\n(i) রেণুর স্বামী\n(ii) স্বল্পবান\n(iii) প্রাগোচ্ছল\nনিচের কোনটি সঠিক?","options":["i, ii","ii, iii","i, iii","i, ii, iii"],"answer":3,"exp":""},
  {"q":"'বর অতি সুপাত্র।'- উক্তিটি কার?","options":["কুসুমলতার","ভ্রমরের","মমতাদির","সুভার"],"answer":1,"exp":""},
  {"q":"'উপেক্ষিত শক্তির উদ্বোধন' প্রবন্ধে কাদের সমষ্টিই জাতি?","options":["ব্যক্তির","সমাজের","রাষ্ট্রের","পরিবারের"],"answer":0,"exp":""},
  {"q":"'আমাদের নতুন গৌরবগাথা' রচনার গ্রাফিতি অনুসারে, কখন আমরা দ্বিগুণ হবো?","options":["বৈশাখে","চৈত্রে","ফাগুনে","আষাঢ়ে"],"answer":2,"exp":""},
  {"q":"নিচের উদ্দীপকের আলোকে পরবর্তী দুইটি প্রশ্নের উত্তর দাও:\nনাদিমদের গ্রামের একটি শতবর্ষী বট গাছ পথচারীদের ছায়া দিত, পাখিদের আশ্রয় দিত এবং গ্রামের পরিবেশের ভারসাম্য বজায় রাখত। কিন্তু রাস্তা প্রশস্ত করার জন্য গাছটি কেটে ফেলা হয়। এরপর অন্যসবাই গাছটির উপকারিতার কথা স্মৃতিচারণ করলেও নাদিম স্মরণ করে এর সৌন্দর্যের কথা।\nউদ্দীপকের নাদিম 'নিমগাছ' গল্পের কার প্রতিরূপ হয়ে উঠেছে?","options":["লক্ষ্মীবউ","গৃহকর্তা","পথিক","কবি"],"answer":3,"exp":""},
  {"q":"নিচের উদ্দীপকের আলোকে পরবর্তী দুইটি প্রশ্নের উত্তর দাও:\nনাদিমদের গ্রামের একটি শতবর্ষী বট গাছ পথচারীদের ছায়া দিত, পাখিদের আশ্রয় দিত এবং গ্রামের পরিবেশের ভারসাম্য বজায় রাখত। কিন্তু রাস্তা প্রশস্ত করার জন্য গাছটি কেটে ফেলা হয়। এরপর অন্যসবাই গাছটির উপকারিতার কথা স্মৃতিচারণ করলেও নাদিম স্মরণ করে এর সৌন্দর্যের কথা।\nউদ্দীপকের বটগাছটি 'নিমগাছ' গল্পের নিমগাছের যে গুণের প্রতিফলন ঘটিয়েছে-\n(i) উপকারিতা\n(ii) ছায়া প্রদান\n(iii) ঔষধিগুণ\nনিচের কোনটি সঠিক?","options":["i, ii","i, iii","ii, iii","i, ii, iii"],"answer":0,"exp":""},
  {"q":"'প্রবাস বন্ধু' রচনায় কাকে 'হরফুন-মৌলা' বলা হয়েছে?","options":["তপুকে","আবদুর রহমানকে","রেণুকে","কাঙালীকে"],"answer":1,"exp":""},
  {"q":"'বই পড়া' প্রবন্ধানুসারে '____ মৃত্যু রেজিস্টার করা হয়'।","options":["দেহের","মনের","আত্মার","জীবনের"],"answer":0,"exp":""},
  {"q":"'নিরীহ বাঙালি' প্রবন্ধে বাঙালি পুরুষদের কোন দিকটি উপস্থাপন করা হয়েছে?","options":["পরিশ্রমপ্রিয়তা","সাহসিকতা","অলসপ্রিয়তা","বুদ্ধিমত্তা"],"answer":2,"exp":""},
  {"q":"'মমতাদি' গল্পটি কোন গ্রন্থভুক্ত?","options":["অভাগীর স্বর্গ","সুভা","একুশের গল্প","সরীসৃপ"],"answer":3,"exp":""},
  {"q":"মক্কার মানুষ মুহম্মদ (স.)-কে 'আল-আমিন' বলত কারণ তিনি ছিলেন-\n(i) বিশ্বস্ত\n(ii) সত্যবাদী\n(iii) নবুয়তপ্রাপ্ত\nনিচের কোনটি সঠিক?","options":["i, ii","ii, iii","i, iii","i, ii, iii"],"answer":0,"exp":""},
  {"q":"কোথাকার বরফি আগন্তুক আফগানিস্তানে মশহুর?","options":["কাবুল","বাগেলা","পাগমান","হেরাত"],"answer":1,"exp":""},
  {"q":"'উপেক্ষিত শক্তির উদ্বোধন' প্রবন্ধের প্রাবন্ধিক নিচের কোনটির বিরুদ্ধে অবস্থান করেছেন?","options":["জাতি, ধর্ম ও সমাজভেদের","অশিক্ষা ও দারিদ্র্যের","সাম্প্রদায়িকতার","অন্ধবিশ্বাসের"],"answer":0,"exp":""},
  {"q":"আজকাল বাংলাসাহিত্য বলে পরিচিত সাহিত্যের পনেরো আনা হচ্ছে-","options":["গ্রামীণ সাহিত্য","লোকসাহিত্য","নাগরিক সাহিত্য","শিশুসাহিত্য"],"answer":2,"exp":""},
  {"q":"নিচের উদ্দীপকের আলোকে পরবর্তী দুইটি প্রশ্নের উত্তর দাও:\nমিনা ও রাজিবের সংসারে সর্বদাই অভাব লেগে থাকে। নুন আনতে পানতা ফুরায় এমন অবস্থা। কোনমতে এধার ওধার থেকে প্রয়োজনীয় জিনিস সংগ্রহ করে তার সংসার চলছে। রাজিবের এমনই করুণ অবস্থা যে বাড়িটা অনেকদিন যাবৎ মেরামত করতে পারছে না। দারিদ্র্যের মাঝেও তাদের দুটি সন্তান আরশি ও অদ্ভুত শৈশব কাটছে অবিরাম খেলাধুলার মাঝে। আরশির বনে-বনে ঘুরে বেড়ানো ও অদ্ভুত নতুন নতুন জানার ইচ্ছা তাদের শৈশবকে দারিদ্র্যের মাঝেও সুন্দর করে তুলেছে।\nউদ্দীপকটি 'আম-আঁটির ভেঁপু' গল্পের কোনটিকে স্মরণ করিয়ে দেয়?","options":["দারিদ্র্য","বিলাসিতা","আধুনিকতা","চিরায়ত শৈশব"],"answer":3,"exp":""},
  {"q":"নিচের উদ্দীপকের আলোকে পরবর্তী দুইটি প্রশ্নের উত্তর দাও:\nমিনা ও রাজিবের সংসারে সর্বদাই অভাব লেগে থাকে। নুন আনতে পানতা ফুরায় এমন অবস্থা। কোনমতে এধার ওধার থেকে প্রয়োজনীয় জিনিস সংগ্রহ করে তার সংসার চলছে। রাজিবের এমনই করুণ অবস্থা যে বাড়িটা অনেকদিন যাবৎ মেরামত করতে পারছে না। দারিদ্র্যের মাঝেও তাদের দুটি সন্তান আরশি ও অদ্ভুত শৈশব কাটছে অবিরাম খেলাধুলার মাঝে। আরশির বনে-বনে ঘুরে বেড়ানো ও অদ্ভুত নতুন নতুন জানার ইচ্ছা তাদের শৈশবকে দারিদ্র্যের মাঝেও সুন্দর করে তুলেছে।\n'আরশি-অদ্ভুত ও আম-আঁটির ভেঁপু' গল্পের অপু-দুর্গা উভয়ের ক্ষেত্রেই-\n(i) প্রেক্ষাপট অভিন্ন\n(ii) দূরন্তপনা উপস্থিত\n(iii) দারিদ্র্যের কষ্ট মুখ্য নয়\nনিচের কোনটি সঠিক?","options":["i, ii","i, iii","ii, iii","i, ii, iii"],"answer":3,"exp":""}
 ]},
{id:"bangla-1st-set-d",cls:"10",subject:"Bangla",title:"বাংলা ১ম পত্র — Set-D",desc:"SSC Model Test 2027 — গদ্য ও উপন্যাস",
  questions:[
  {"q":"'বিদ্যাসাগর' কার উপাধি?","options":["বঙ্কিমচন্দ্র চট্টোপাধ্যায়","দীনেশচন্দ্র সেন","ঈশ্বরচন্দ্র বন্দ্যোপাধ্যায়","রবীন্দ্রনাথ ঠাকুর"],"answer":2,"exp":""},
  {"q":"'ফুলের বিবাহ' রচনায় কোনটিকে বর হিসেবে সুপাত্র আখ্যায়িত করা হয়েছে?","options":["গোলাপ","জবা","চাঁপা","বেলি"],"answer":0,"exp":""},
  {"q":"রাজ্য স্থাপন অপেক্ষা কোনটি সহজে লাভ করা যায়?","options":["ধনসম্পদ","'রাজা' উপাধি","রাজপ্রাসাদ","সৈন্যবাহিনী"],"answer":1,"exp":""},
  {"q":"যে জাতি যত নিরানন্দ, সে জাতি তত-","options":["সজীব","প্রাণবন্ত","শক্তিশালী","নির্জীব"],"answer":3,"exp":""},
  {"q":"সুভাকে সাধারণ বালক-বালিকারা এক প্রকার ভয় করিত, কারণ-\n(i) বোবা হওয়ার জন্য\n(ii) চঞ্চল ও প্রাণবন্ত ছিল বলে\n(iii) বৃহৎ প্রকৃতির মতো বিজন মহত্ত্ব আছে বলে\nনিচের কোনটি সঠিক?","options":["i, ii","ii, iii","i, iii","i, ii, iii"],"answer":2,"exp":""},
  {"q":"ইউরোপ আমেরিকাতে বড় বড় বিদ্বানদের সভাকে কী বলা হয়?","options":["Folklore Society","Royal Society","Science Society","Literary Society"],"answer":0,"exp":""},
  {"q":"কোন স্থানে আবু সাইদ বুক চিতিয়ে পুলিশের গুলির সামনে এগিয়ে আসে?","options":["ঢাকা","চট্টগ্রাম","রংপুর","রাজশাহী"],"answer":2,"exp":""},
  {"q":"তপু মারা যাওয়ার পর কে এসে মালপত্র সব নিয়ে গেল?","options":["অপু","রেণু","কাঙালী","তপুর মা"],"answer":1,"exp":""},
  {"q":"নিচের উদ্দীপকের আলোকে পরবর্তী দুইটি প্রশ্নের উত্তর দাও:\nচ্যাটার্জি বাড়ির গৃহকর্তা কলেরায় মারা গেলে তার ছেলেমেয়েরা ধুমধাম করে তার সংস্কার করলেন যা দেখে মৃণালিনী মনে মনে এমন ছেলের হাতের আগুন পাওয়ার শেষ ইচ্ছা প্রকাশ করলো। নিচু জাতের মেয়ে হওয়ায় শেষ পর্যন্ত তার শেষ ইচ্ছা অপূর্ণ রয়ে গেল।\nউদ্দীপকের ঘটনার সাথে কোন গল্পটির মিল রয়েছে?","options":["একুশের গল্প","সুভা","মমতাদি","অভাগীর স্বর্গ"],"answer":3,"exp":""},
  {"q":"নিচের উদ্দীপকের আলোকে পরবর্তী দুইটি প্রশ্নের উত্তর দাও:\nচ্যাটার্জি বাড়ির গৃহকর্তা কলেরায় মারা গেলে তার ছেলেমেয়েরা ধুমধাম করে তার সংস্কার করলেন যা দেখে মৃণালিনী মনে মনে এমন ছেলের হাতের আগুন পাওয়ার শেষ ইচ্ছা প্রকাশ করলো। নিচু জাতের মেয়ে হওয়ায় শেষ পর্যন্ত তার শেষ ইচ্ছা অপূর্ণ রয়ে গেল।\nউদ্দীপকের মৃণালিনী ও কাঙালীর মার জীবনের সাদৃশ্যপূর্ণ দিক হল-\n(i) উঁচু-নিচু জাতিভেদভেদ\n(ii) সংসারের প্রতি উদাসীন\n(iii) ছেলের হাতের আগুন পাওয়ার আশা\nনিচের কোনটি সঠিক?","options":["i, ii","ii, iii","i, iii","i, ii, iii"],"answer":2,"exp":""},
  {"q":"মমতাদির ছেলের বয়স কত?","options":["পাঁচ বছর","তিন বছর","সাত বছর","দশ বছর"],"answer":0,"exp":""},
  {"q":"'প্রত্যুপকার' রচনাটি কোন গ্রন্থ হতে সংকলন করা হয়?","options":["সরীসৃপ","ঠাকুরমার ঝুলি","আখ্যানমঞ্জরী","গল্পগুচ্ছ"],"answer":2,"exp":""},
  {"q":"'সুভা' গল্পটিতে বাণীকণ্ঠ সুভাকে নিয়ে কোথায় যাওয়ার সিদ্ধান্ত নিয়েছিল?","options":["ঢাকা","কলকাতা","রংপুর","মদিনা"],"answer":1,"exp":""},
  {"q":"কোন কথা প্রচারিত হলে মদিনায় আঁধার ঘনিয়ে আসে?","options":["মুহম্মদ (স.) এর জন্ম সংবাদ","যুদ্ধের সংবাদ","ভূমিকম্পের সংবাদ","মুহম্মদ (স.) এর মৃত্যু সংবাদ"],"answer":3,"exp":""},
  {"q":"'একুশের গল্প' রচনায় রয়েছে-\n(i) প্রকৃতিঘনিষ্ঠ গ্রামীণ জীবনচিত্র\n(ii) রাষ্ট্রভাষার জন্য প্রাণদান\n(iii) নিরন্তর সংগ্রামের চিত্র\nনিচের কোনটি সঠিক?","options":["i, ii","ii, iii","i, iii","i, ii, iii"],"answer":1,"exp":""},
  {"q":"'আমার মেয়েগুলি বড়ো লাজুক'- উক্তিটি কার?","options":["বৃদ্ধ","ভ্রমর","কুসুমলতা","মমতাদি"],"answer":0,"exp":""},
  {"q":"'উপেক্ষিত শক্তির উদ্বোধন' প্রবন্ধে প্রাবন্ধিকের কোন মানসিকতার পরিচয় পাওয়া যায়?","options":["সাম্প্রদায়িক","ধনতান্ত্রিক","সাম্যবাদী","রাজতান্ত্রিক"],"answer":2,"exp":""},
  {"q":"কত সালের শুরুতে প্রহসনের নির্বাচনে ক্ষমতা দখল করে সরকার?","options":["২০২৩","২০২৪","২০২২","২০২১"],"answer":1,"exp":""},
  {"q":"নিচের উদ্দীপকের আলোকে পরবর্তী দুইটি প্রশ্নের উত্তর দাও:\n'কোন রঙে কত খুন দিল নর, লেখা আছে ইতিহাসে, কত নারী দিল সিঁথির সিঁদুর, লেখা নাই তার পাশে।'\nউদ্দীপকের দ্বিতীয় চরণের সঙ্গে 'নিমগাছ' গল্পের কোন বাক্যের মিল রয়েছে?","options":["নিমগাছ একটি ঔষধি গাছ।","নিমগাছের ছায়া শীতল।","নিমগাছ বাড়ির শোভা বাড়ায়।","গৃহকর্ম-নিপুণা লক্ষ্মীবউটার ঠিক এক দশা।"],"answer":3,"exp":""},
  {"q":"নিচের উদ্দীপকের আলোকে পরবর্তী দুইটি প্রশ্নের উত্তর দাও:\n'কোন রঙে কত খুন দিল নর, লেখা আছে ইতিহাসে, কত নারী দিল সিঁথির সিঁদুর, লেখা নাই তার পাশে।'\nউদ্দীপকে 'নিমগাছ' গল্পের যে বিষয় ফুটে উঠেছে-\n(i) নিমগাছের উপকারিতা\n(ii) নারীর আত্মত্যাগ\n(iii) নারীর অবমূল্যায়ন\nনিচের কোনটি সঠিক?","options":["i, ii","i, iii","ii, iii","i, ii, iii"],"answer":2,"exp":""},
  {"q":"'প্রবাস বন্ধু' রচনায় কাকে নরদানব বলা হয়েছে?","options":["আবদুর রহমানকে","তপুকে","রেণুকে","কাঙালীকে"],"answer":0,"exp":""},
  {"q":"সুশিক্ষিত লোক মাত্রেই-","options":["শিক্ষিত","পণ্ডিত","স্বশিক্ষিত","বিদ্বান"],"answer":2,"exp":""},
  {"q":"'নিরীহ বাঙালি' প্রবন্ধে কীসের গুণ অনুসারে শরীরের পুষ্টি হয়?","options":["জলের গুণ","খাদ্যের গুণ","বাতাসের গুণ","ঘুমের গুণ"],"answer":1,"exp":""},
  {"q":"স্কুলপড়ুয়া ছেলেটি মমতাদির কাছে কীসের মর্যাদা লাভ করে?","options":["বড় ভাইয়ের","ছেলের","বন্ধুর","ছোট ভাইয়ের"],"answer":3,"exp":""},
  {"q":"হজরত আবুবকর (রা.) রাসুলের প্রতি শ্রদ্ধা নিবেদনের সীমারেখা তৈরি করেছেন-\n(i) শিশির অঙ্গ মাটিতে লুটিয়ে\n(ii) আত্মবিস্মৃতির পূর্ণ সম্ভাবনার মাঝে দাঁড়িয়ে\n(iii) মুষ্টির মুসলিমের চেতনা ফিরিয়ে\nনিচের কোনটি সঠিক?","options":["i, ii","i, iii","ii, iii","i, ii, iii"],"answer":2,"exp":""},
  {"q":"'প্রবাস বন্ধু' গল্পের লেখক শীতকাল কোথায় কাটাতে চায়?","options":["পানশির","কাবুল","পাগমান","হেরাত"],"answer":0,"exp":""},
  {"q":"দৈন্য শব্দের অর্থ নিচের কোনটি?","options":["ধন","ঐশ্বর্য","দীনতা","গর্ব"],"answer":2,"exp":""},
  {"q":"আজকাল বাংলাসাহিত্যে কত আনা শহরে সাহিত্য?","options":["দশ আনা","পনেরো আনা","বারো আনা","ষোলো আনা"],"answer":1,"exp":""},
  {"q":"নিচের উদ্দীপকের আলোকে পরবর্তী দুইটি প্রশ্নের উত্তর দাও:\nরাফি শহরে বড় হলেও ছুটিতে গ্রামের বাড়িতে যায়। সেখানে সে নদী, খাল, মাঠ, বন, বাগান দেখে মুগ্ধ হয়ে যায়। প্রকৃতির প্রতি গভীর ভালোবাসা অনুভব করে, কৌতূহলী হয়ে সে নানা জিনিস বানানোর চেষ্টা করে। গ্রামের ছেলেদের সাথে গোরু-ছাগল চরিয়ে আর বিরামহীন খেলাধুলা করে তার দিন কেটে যায়।\nরাফির সাথে 'আম-আঁটির ভেঁপু' গল্পের কোন চরিত্রের মিল পাওয়া যায়?","options":["দুর্গা","রিমন","রিতা","অপু"],"answer":3,"exp":""},
  {"q":"নিচের উদ্দীপকের আলোকে পরবর্তী দুইটি প্রশ্নের উত্তর দাও:\nরাফি শহরে বড় হলেও ছুটিতে গ্রামের বাড়িতে যায়। সেখানে সে নদী, খাল, মাঠ, বন, বাগান দেখে মুগ্ধ হয়ে যায়। প্রকৃতির প্রতি গভীর ভালোবাসা অনুভব করে, কৌতূহলী হয়ে সে নানা জিনিস বানানোর চেষ্টা করে। গ্রামের ছেলেদের সাথে গোরু-ছাগল চরিয়ে আর বিরামহীন খেলাধুলা করে তার দিন কেটে যায়।\nউদ্দীপকে 'আম-আঁটির ভেঁপু' গল্পের যে দিকটি অনুপস্থিত-\n(i) দারিদ্র্যের চিত্র\n(ii) প্রকৃতি ঘনিষ্ঠতা\n(iii) দুরন্তপনা ও কৌতূহলপ্রবণ\nনিচের কোনটি সঠিক?","options":["i","iii","i, ii","ii, iii"],"answer":0,"exp":""}
 ]},];
/* Venn diagram for the General Math Set & Function Q22 (shaded part = A ∩ B).
   Inline SVG — snapshot pushes are UTF-8 only, so no PNG is used. */
const VENN=`<svg class="venn" viewBox="0 0 200 120" role="img" aria-label="Venn diagram of two overlapping sets A and B, the overlapping part shaded"><path d="M100,26.5 A45,45 0 0 1 100,93.5 A45,45 0 0 1 100,26.5 Z" fill="#8B9CB0"/><circle cx="70" cy="60" r="45" fill="none" stroke="#0B1F3A" stroke-width="2.5"/><circle cx="130" cy="60" r="45" fill="none" stroke="#0B1F3A" stroke-width="2.5"/><text x="50" y="67" font-size="24" font-weight="700" fill="#0B1F3A">A</text><text x="140" y="67" font-size="24" font-weight="700" fill="#0B1F3A">B</text></svg>`;

/* ---------- SSC 2027 exam routine (final, approved 24 Aug 2026) ----------
   The PDF sent earlier (memo আশিবো/প্রশা/২০১০/, dated 14/05/2026) was the
   OLD proposed routine starting 7 Jan 2027 — the board replaced it on
   24 Aug 2026 with this March–April routine. Written exams 14 Mar–15 Apr
   2027, all at 10:00 AM; practicals by 22 Apr 2027. Subject names and
   codes follow the board's own routine. */
const ROUTINE = [
{ d:'2027-03-14', s:[['বাংলা (আবশ্যিক)-১ম পত্র','101'],['সহজ বাংলা-১ম পত্র','103']] },
{ d:'2027-03-16', s:[['বাংলা (আবশ্যিক)-২য় পত্র','102'],['সহজ বাংলা-২য় পত্র','104']] },
{ d:'2027-03-18', s:[['ইংরেজি (আবশ্যিক)-১ম পত্র','107']] },
{ d:'2027-03-21', s:[['ইংরেজি (আবশ্যিক)-২য় পত্র','108']] },
{ d:'2027-03-22', s:[['তথ্য ও যোগাযোগ প্রযুক্তি','154']] },
{ d:'2027-03-25', s:[['গণিত (আবশ্যিক)','109']] },
{ d:'2027-03-28', s:[['বাংলাদেশ ও বিশ্ব পরিচয়','150']] },
{ d:'2027-03-30', s:[['পদার্থবিজ্ঞান (তত্ত্বীয়)','136'],['বাংলাদেশের ইতিহাস ও বিশ্বসভ্যতা','153'],['ফিন্যান্স ও ব্যাংকিং','152']] },
{ d:'2027-04-01', s:[['ভূগোল ও পরিবেশ','110']] },
{ d:'2027-04-04', s:[['রসায়ন (তত্ত্বীয়)','137'],['পৌরনীতি ও নাগরিকতা','140'],['ব্যবসায় উদ্যোগ','143']] },
{ d:'2027-04-06', s:[['গার্হস্থ্যবিজ্ঞান (তত্ত্বীয়)','151'],['কৃষিশিক্ষা (তত্ত্বীয়)','134'],['সঙ্গীত (তত্ত্বীয়)','149'],['আরবি','121'],['সংস্কৃত','123'],['পালি','124'],['শারীরিক শিক্ষা ও ক্রীড়া (তত্ত্বীয়)','133'],['চারু ও কারুকলা (তত্ত্বীয়)','148']] },
{ d:'2027-04-08', s:[['হিসাববিজ্ঞান','146']] },
{ d:'2027-04-11', s:[['উচ্চতর গণিত (তত্ত্বীয়)','126'],['বিজ্ঞান','127']] },
{ d:'2027-04-13', s:[['জীববিজ্ঞান (তত্ত্বীয়)','138'],['অর্থনীতি','141']] },
{ d:'2027-04-15', s:[['ইসলাম ও নৈতিক শিক্ষা / ইসলাম শিক্ষা','111'],['হিন্দুধর্ম ও নৈতিক শিক্ষা / হিন্দুধর্ম শিক্ষা','112'],['বৌদ্ধধর্ম ও নৈতিক শিক্ষা / বৌদ্ধধর্ম শিক্ষা','113'],['খ্রিস্টধর্ম ও নৈতিক শিক্ষা / খ্রিস্টধর্ম শিক্ষা','114']] },
];
const MONTHS={en:['January','February','March','April','May','June','July','August','September','October','November','December'],bn:['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর']};
const DAYS={en:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],bn:['রবিবার','সোমবার','মঙ্গলবার','বুধবার','বৃহস্পতিবার','শুক্রবার','শনিবার']};
const fmtDate = iso => { const dt=new Date(iso+'T00:00:00'); return num(dt.getDate())+' '+MONTHS[state.lang][dt.getMonth()]+' '+num(dt.getFullYear())+', '+DAYS[state.lang][dt.getDay()]; };

/* ---------- SSC 2027 countdown ----------
   Big "Days to go", small hours/minutes/seconds below, ticking live.
   Target: first exam, 14 Mar 2027 10:00 AM Dhaka time. While the exams
   run it counts down to the last exam (15 Apr); after that it says done.
   One global 1-second ticker updates every [data-cd] block on the page,
   so it survives re-renders when the user navigates. */
const CD_START = Date.parse('2027-03-14T10:00:00+06:00');
const CD_END = Date.parse('2027-04-15T23:59:59+06:00');
const cdInner = () => `<div class="cd-days"><span class="cd-num" data-cd-days>–</span><span class="cd-cap" data-cd-cap>${t('routine_days')}</span></div>
<div class="cd-hms" data-cd-hms><span><b data-cd-h>–</b><i>${t('routine_hours')}</i></span><span><b data-cd-m>–</b><i>${t('routine_mins')}</i></span><span><b data-cd-s>–</b><i>${t('routine_secs')}</i></span></div>
<span class="cd-sub" data-cd-sub>${t('routine_starts')}</span>`;
function tickCd(){
  const now=Date.now();
  document.querySelectorAll('[data-cd]').forEach(el=>{
    const d=el.querySelector('[data-cd-days]'), cap=el.querySelector('[data-cd-cap]'),
      h=el.querySelector('[data-cd-h]'), m=el.querySelector('[data-cd-m]'), s=el.querySelector('[data-cd-s]'),
      hms=el.querySelector('[data-cd-hms]'), sub=el.querySelector('[data-cd-sub]');
    if(!d) return;
    const fill=(target,label)=>{
      const diff=target-now, rem=diff%864e5;
      d.textContent=num(Math.floor(diff/864e5));
      if(h) h.textContent=num(Math.floor(rem/36e5));
      if(m) m.textContent=num(Math.floor(rem%36e5/6e4));
      if(s) s.textContent=num(Math.floor(rem%6e4/1e3));
      if(cap) cap.textContent=label;
      if(hms) hms.style.display='';
    };
    if(now<CD_START){ fill(CD_START,t('routine_days')); if(sub) sub.textContent=t('routine_starts'); }
    else if(now<=CD_END){ fill(CD_END,t('routine_days_end')); if(sub) sub.textContent=t('routine_live'); }
    else { d.textContent='✓'; if(cap) cap.textContent=t('routine_done'); if(hms) hms.style.display='none'; if(sub) sub.textContent=t('routine_done'); }
  });
}
/* UI text in English and Bangla. Resource titles and descriptions stay exactly as typed in the sheet. */
const STR = {
en:{ nav_home:'Home',nav_all:'All Files',nav_class8:'Class 8',nav_class9:'Class 9',nav_class10:'Class 10',nav_qbank:'Question Bank',nav_exam:'Exam Resources',nav_extra:'Extra Resources',nav_wall:'Words on the Wall',nav_saved:'Saved',nav_search:'Search',nav_mcq:'MCQ Exam',nav_routine:'Routine',nav_contact:'Contact Us',
notice_h:'BEYOND Notice',notice_empty:'New resources and exam news will appear here.',
courses_h:'Learn by class',courses_sub:'Pick your class and start — notes, questions and practice, chapter by chapter.',
mcq_h:'MCQ Exam',mcq_sub:'Practice with exam-style MCQs. All questions are on one page, top to bottom — answer them all, submit, and see your marks at once.',
mcq_sets:'Choose a set',mcq_q:'questions',mcq_marks:'marks',mcq_start:'Start exam →',mcq_name:'Your name (optional)',mcq_answered:'Answered',mcq_submit:'Submit exam',mcq_result:'Your result',mcq_out_of:'out of',mcq_correct:'Correct',mcq_wrong:'Wrong',mcq_notanswered:'Not answered',mcq_your:'Your answer',mcq_right:'Correct answer',mcq_retry:'Try again',mcq_back:'← Back to all sets',mcq_last:'Last score',proctor_h:'Camera proctoring',proctor_sub:'This exam uses your front camera to flag suspicious behaviour: no face, more than one person, head turned, head up/down, eyes looking away, or switching tabs/apps.',proctor_privacy:'Privacy: the camera is checked only inside this browser on your device. No photo or video is uploaded or saved. Alerts are flags for review, not proof of cheating.',proctor_enable:'Turn on camera & start',proctor_starting:'Starting camera…',proctor_calibrating:'Look at the screen normally — calibrating…',proctor_ready:'Camera ready',proctor_normal:'Normal',proctor_warning:'Warning',proctor_alert:'Alert',proctor_alerts:'Alerts',proctor_risk:'Risk',proctor_no_face:'No face detected',proctor_multiple:'Multiple people',proctor_head_turned:'Head turned',proctor_head_down:'Head down',proctor_head_up:'Head up',proctor_eyes_away:'Eyes looking away',proctor_tab:'Tab/app switched',proctor_camera_off:'Camera turned off',proctor_error:'Camera could not start. Allow camera permission, close other apps using the camera, then try again.',proctor_unsupported:'This browser does not support camera proctoring. Use the latest Chrome on Android or a computer browser.',proctor_summary:'Proctoring summary',proctor_no_alerts:'No proctoring alerts.',proctor_recalibrate:'Recalibrate',proctor_practice:'Practice without camera',proctor_practice_note:'Practice mode: no camera, no proctoring alerts. Use camera mode for a real exam-style attempt.',proctor_practice_result:'Practice mode — camera was off, so there is no proctoring summary.',proctor_mode_camera:'Camera proctored mode',proctor_mode_practice:'Practice mode (no camera)',proctor_repeated:'Repeated looking away',proctor_combined:'Head and eyes away together',proctor_err_permission:'Camera permission was blocked. Click the camera/lock icon in the address bar, allow Camera for this site, then try again.',proctor_err_notfound:'No camera was found on this device. Connect a webcam, or use practice mode.',proctor_err_busy:'The camera is busy or blocked by another app. Close Zoom/Meet/Camera apps, then try again.',proctor_err_model:'The camera opened, but the face-detection model could not load. Check the internet connection and try again.',proctor_err_detail:'Details',
routine_h:'SSC Exam Routine 2027',routine_sub:'Written exams 14 March – 15 April 2027. Every written exam starts at 10:00 AM.',routine_days:'Days to go',routine_days_end:'Days left (last exam)',routine_hours:'Hours',routine_mins:'Minutes',routine_secs:'Seconds',routine_starts:'SSC 2027 starts 14 March 2027, 10:00 AM',routine_live:'Exams are on now — last exam 15 April',routine_done:'SSC 2027 exams are over',routine_th_subject:'Subject',routine_th_code:'Code',routine_th_date:'Date & Day',routine_practical_h:'Practical exams',routine_practical:'All practical exams, including Music, must be completed by 22 April 2027 at your own exam centre. Practicals start at 10:00 AM every day.',routine_note:'Final routine approved by the Ministry of Education on 24 August 2026. The board may change the dates if needed.',
contact_h:'Contact Us',contact_sub:'Send a message, feedback or a suggestion — your teacher will read it.',
all_h:'All Files',all_sub:'Every resource in one place — filter by class, subject, chapter or type.',
sort:'Sort',sort_new:'Newest first',sort_az:'Title A–Z',view_all:'View all files →',
hero_h1:'Learn Better Through Practice & Growth',hero_h2:'Learn Better Through<br>Practice &amp; Growth',hero_p:'Organized notes, question banks, and complete exam preparation—all in one place.',hero_tag:'Everything for Learning at BEYOND',
tile_qbank:'Question Bank',tile_class:'Classes',tile_exam:'Exam',tile_pdf:'PDFs',tile_notice:'Notice',tile_contact:'Contact',
nav_ask:'Ask Your Teacher',ask_h:'Ask Your Teacher',ask_sub:'Stuck on a chapter, a question or a problem? Write it here — your teacher will see it and answer.',nav_submit:'Submit Solved Copy',submit_h:'Submit Your Solved Copy',submit_sub:'Solved a resource on paper? Upload a photo of your solved copy here — your teacher will check it.',
nav_aicheck:'AI Check',aicheck_h:'Check with AI',aicheck_sub:'Solved a question on paper? Upload a photo and AI will check it against the answer key — as practice feedback. Your teacher gives the final marks.',aicheck_note:'AI can misread handwriting. This is practice feedback, not final marks.',aicheck_set:'Choose a set',aicheck_physics:'Physics SQ (Q1–Q10)',aicheck_bangla:'Bangla CQ — আম-আঁটির ভেঁপু (Q1)',aicheck_q:'Question',aicheck_photo:'Photo of your answer',aicheck_check:'Check my answer',aicheck_checking:'Checking… this takes a few seconds',aicheck_result:'Result',aicheck_correct:'Correct',aicheck_partial:'Partly correct',aicheck_wrong:'Wrong',aicheck_out_of:'out of',aicheck_try:'Check another',aicheck_err:'Could not check. Try again.',aicheck_err_nokey:'AI check is not switched on yet — the teacher will switch it on soon.',aicheck_err_timeout:'It took too long. Check your connection and try again.',aicheck_no_photo:'First add a photo of your answer.',
ask_name:'Your name (optional)',ask_name_ph:'e.g. Sabbir',ask_class:'Class',ask_subject:'Subject',ask_q:'Your question',ask_q_ph:'Write your question here…',ask_send:'Send question',
ask_ok_t:'Question sent!',ask_ok_m:'Thank you — your teacher will read it and answer soon.',ask_err:'Could not send. Check your connection and try again.',
search_ph:'Try: Chemical Bond, Digestion, Chapter 5, CQ',search_btn:'Search',popular:'Popular searches',subjects:'Subjects',recent:'Recently added',
qbank_h:'Question Bank',qbank_sub:'CQ, SQ, MCQ, board questions and practice sets. Filter by class, subject, chapter and type.',
exam_h:'Exam Resources',exam_sub:'Model tests, revision sheets, suggestions and previous papers.',
extra_h:'Extra Resources',extra_sub:'Books, slides, videos and useful websites for going further.',
wall_h:'WORDS ON THE WALL',wall_sub:'Thoughts to remember. Questions to consider. Words to carry.',
class_sub:'Notes, worksheets, questions and more, organised chapter by chapter.',
search_h:'Search',search_empty_t:'Search BEYOND',search_empty_m:'Type a topic, chapter or question type to begin.',
no_results_t:'No results',no_results_m:'Try a shorter word, check the spelling, or clear the filters.',
nothing_t:'Nothing found yet',nothing_m:'Try another word, or clear the filters.',
no_res_t:'No resources yet',no_res_m:'New materials will appear here as soon as they are added.',
load_err_t:'Could not load resources',load_err_m:'Check your internet connection, then',retry:'try again',
setup_t:'Almost ready',setup_m:'The resource list has not been connected yet.',
clear:'Clear filters',all:'All',all_subjects:'All subjects',resources:'{n} resources',resources_one:'1 resource',results_for:'{n} results for “{q}”',results_for_one:'1 result for “{q}”',
view:'View',open:'Open',download:'Download',soon:'Link coming soon',save:'Save',saved:'Saved',new:'NEW',
on_wall:'On the wall',footer:'An independent learning space, built around the belief that knowledge should be accessible to everyone.',
empty_wall_t:'The wall is quiet for now',empty_wall_m:'New words will appear here soon.',
saved_h:'Saved resources',saved_sub:'Your saved resources, kept in this browser.',
saved_empty_t:'Nothing saved yet',saved_empty_m:'Tap Save on any resource to keep it here.',
cls:'Class',subject:'Subject',chapter:'Chapter',type:'Type' },
bn:{ nav_home:'হোম',nav_all:'সব ফাইল',nav_class8:'ক্লাস ৮',nav_class9:'ক্লাস ৯',nav_class10:'ক্লাস ১০',nav_qbank:'প্রশ্ন ব্যাংক',nav_exam:'পরীক্ষার রিসোর্স',nav_extra:'অতিরিক্ত রিসোর্স',nav_wall:'দেয়ালের কথা',nav_saved:'সেভ করা',nav_search:'খুঁজুন',nav_mcq:'MCQ পরীক্ষা',nav_routine:'রুটিন',nav_contact:'যোগাযোগ',
notice_h:'BEYOND নোটিশ',notice_empty:'নতুন রিসোর্স আর পরীক্ষার খবর এখানে দেখা যাবে।',
courses_h:'ক্লাস অনুযায়ী শেখো',courses_sub:'তোমার ক্লাস বেছে নাও আর শুরু করো — নোট, প্রশ্ন আর প্র্যাকটিস, অধ্যায় অনুযায়ী।',
mcq_h:'MCQ পরীক্ষা',mcq_sub:'পরীক্ষার মতো MCQ দিয়ে প্র্যাকটিস করো। সব প্রশ্ন এক পেজে, উপর থেকে নিচে থাকবে — সবগুলোর উত্তর দিয়ে সাবমিট করলেই মার্কস দেখতে পাবে।',
mcq_sets:'সেট বেছে নাও',mcq_q:'টি প্রশ্ন',mcq_marks:'মার্কস',mcq_start:'পরীক্ষা শুরু করো →',mcq_name:'তোমার নাম (ঐচ্ছিক)',mcq_answered:'উত্তর দিয়েছো',mcq_submit:'পরীক্ষা জমা দাও',mcq_result:'তোমার ফলাফল',mcq_out_of:'এর মধ্যে',mcq_correct:'সঠিক',mcq_wrong:'ভুল',mcq_notanswered:'উত্তর দাওনি',mcq_your:'তোমার উত্তর',mcq_right:'সঠিক উত্তর',mcq_retry:'আবার চেষ্টা করো',mcq_back:'← সব সেটে ফিরে যাও',mcq_last:'শেষ স্কোর',proctor_h:'ক্যামেরা প্রোক্টরিং',proctor_sub:'এই পরীক্ষায় সামনের ক্যামেরা দিয়ে সন্দেহজনক আচরণ ধরা হবে: মুখ না থাকা, একাধিক মানুষ, মাথা ঘোরানো, মাথা উপরে/নিচে, চোখ অন্যদিকে, অথবা ট্যাব/অ্যাপ বদলানো।',proctor_privacy:'গোপনীয়তা: ক্যামেরা শুধু তোমার ডিভাইসের এই ব্রাউজারেই যাচাই হয়। কোনো ছবি বা ভিডিও আপলোড বা সেভ হয় না। অ্যালার্ট মানেই প্রমাণ নয়, শুধু যাচাইয়ের জন্য সতর্কবার্তা।',proctor_enable:'ক্যামেরা চালু করে শুরু করো',proctor_starting:'ক্যামেরা চালু হচ্ছে…',proctor_calibrating:'স্ক্রিনের দিকে স্বাভাবিকভাবে তাকাও — ক্যালিব্রেশন হচ্ছে…',proctor_ready:'ক্যামেরা প্রস্তুত',proctor_normal:'স্বাভাবিক',proctor_warning:'সতর্কবার্তা',proctor_alert:'অ্যালার্ট',proctor_alerts:'অ্যালার্ট',proctor_risk:'ঝুঁকি',proctor_no_face:'মুখ দেখা যাচ্ছে না',proctor_multiple:'একাধিক মানুষ',proctor_head_turned:'মাথা ঘোরানো',proctor_head_down:'মাথা নিচে',proctor_head_up:'মাথা উপরে',proctor_eyes_away:'চোখ অন্যদিকে',proctor_tab:'ট্যাব/অ্যাপ বদলানো',proctor_camera_off:'ক্যামেরা বন্ধ হয়ে গেছে',proctor_error:'ক্যামেরা চালু করা যায়নি। ক্যামেরার অনুমতি দাও, ক্যামেরা ব্যবহার করা অন্য অ্যাপ বন্ধ করো, তারপর আবার চেষ্টা করো।',proctor_unsupported:'এই ব্রাউজারে ক্যামেরা প্রোক্টরিং চলবে না। Android-এ সর্বশেষ Chrome অথবা কম্পিউটারের ব্রাউজার ব্যবহার করো।',proctor_summary:'প্রোক্টরিং সারাংশ',proctor_no_alerts:'কোনো প্রোক্টরিং অ্যালার্ট হয়নি।',proctor_recalibrate:'আবার ক্যালিব্রেট করো',proctor_practice:'ক্যামেরা ছাড়া প্র্যাকটিস করো',proctor_practice_note:'প্র্যাকটিস মোড: ক্যামেরা থাকবে না, প্রোক্টরিং অ্যালার্টও হবে না। আসল পরীক্ষার মতো দিতে ক্যামেরা মোড ব্যবহার করো।',proctor_practice_result:'প্র্যাকটিস মোড — ক্যামেরা বন্ধ ছিল, তাই প্রোক্টরিং সারাংশ নেই।',proctor_mode_camera:'ক্যামেরা প্রোক্টরিং মোড',proctor_mode_practice:'প্র্যাকটিস মোড (ক্যামেরা ছাড়া)',proctor_repeated:'বারবার অন্যদিকে তাকানো',proctor_combined:'মাথা ও চোখ একসাথে অন্যদিকে',proctor_err_permission:'ক্যামেরার অনুমতি বন্ধ আছে। Address bar-এর camera/lock icon-এ ক্লিক করে এই site-এর জন্য Camera Allow করো, তারপর আবার চেষ্টা করো।',proctor_err_notfound:'এই ডিভাইসে কোনো ক্যামেরা পাওয়া যায়নি। Webcam লাগাও, অথবা প্র্যাকটিস মোড ব্যবহার করো।',proctor_err_busy:'ক্যামেরা অন্য অ্যাপ ব্যবহার করছে বা আটকে আছে। Zoom/Meet/Camera অ্যাপ বন্ধ করে আবার চেষ্টা করো।',proctor_err_model:'ক্যামেরা খুলেছে, কিন্তু face-detection model লোড হয়নি। Internet connection চেক করে আবার চেষ্টা করো।',proctor_err_detail:'বিস্তারিত',
routine_h:'এসএসসি পরীক্ষার রুটিন ২০২৭',routine_sub:'লিখিত পরীক্ষা ১৪ মার্চ – ১৫ এপ্রিল ২০২৭। সব লিখিত পরীক্ষা সকাল ১০:০০টায় শুরু।',routine_days:'দিন বাকি',routine_days_end:'শেষ পরীক্ষার দিন বাকি',routine_hours:'ঘণ্টা',routine_mins:'মিনিট',routine_secs:'সেকেন্ড',routine_starts:'এসএসসি ২০২৭ শুরু ১৪ মার্চ ২০২৭, সকাল ১০:০০টা',routine_live:'পরীক্ষা চলছে — শেষ পরীক্ষা ১৫ এপ্রিল',routine_done:'এসএসসি ২০২৭ পরীক্ষা শেষ',routine_th_subject:'বিষয়',routine_th_code:'কোড',routine_th_date:'তারিখ ও দিন',routine_practical_h:'ব্যবহারিক পরীক্ষা',routine_practical:'সঙ্গীতসহ সকল বিষয়ের ব্যবহারিক পরীক্ষা ২২ এপ্রিল ২০২৭-এর মধ্যে নিজ কেন্দ্রে শেষ করতে হবে। ব্যবহারিক পরীক্ষা প্রতিদিন সকাল ১০:০০টায় শুরু।',routine_note:'২৪ আগস্ট ২০২৬ শিক্ষা মন্ত্রণালয়ের অনুমোদিত চূড়ান্ত রুটিন। প্রয়োজনে বোর্ড তারিখ পরিবর্তন করতে পারে।',
contact_h:'যোগাযোগ',contact_sub:'মেসেজ, মতামত বা পরামর্শ পাঠাও — তোমার শিক্ষক পড়বেন।',
all_h:'সব ফাইল',all_sub:'সব রিসোর্স এক জায়গায় — ক্লাস, বিষয়, অধ্যায় বা ধরন দিয়ে ফিল্টার করো।',
sort:'সাজান',sort_new:'নতুন আগে',sort_az:'নাম অনুযায়ী (A–Z)',view_all:'সব ফাইল দেখুন →',
hero_h1:'শিক্ষায়, চর্চায় ও সাফল্যে শেখা হোক আরও সহজ',hero_h2:'শিক্ষায়, চর্চায় ও সাফল্যে<br>শেখা হোক আরও সহজ',hero_p:'গোছানো নোট, প্রশ্নব্যাংক আর পরীক্ষার সেরা প্রস্তুতি এখন এক জায়গায়।',hero_tag:'শেখার সবকিছু BEYOND-এ',
tile_qbank:'প্রশ্নব্যাংক',tile_class:'ক্লাস',tile_exam:'পরীক্ষা',tile_pdf:'পিডিএফ',tile_notice:'নোটিশ',tile_contact:'যোগাযোগ',
nav_ask:'শিক্ষককে জিজ্ঞেস করো',ask_h:'শিক্ষককে জিজ্ঞেস করো',ask_sub:'কোনো অধ্যায়, প্রশ্ন বা অঙ্কে আটকে গেছো? এখানে লেখো — তোমার শিক্ষক দেখবেন আর উত্তর দেবেন।',nav_submit:'Solved Copy জমা দাও',submit_h:'Solved Copy জমা দাও',submit_sub:'খাতায় solve করেছো? তোমার solved copy-র ছবি এখানে জমা দাও — তোমার শিক্ষক দেখবেন।',
nav_aicheck:'AI যাচাই',aicheck_h:'AI দিয়ে যাচাই করো',aicheck_sub:'খাতায় প্রশ্ন solve করেছো? ছবি তুলে দাও — AI উত্তরমালার সাথে মিলিয়ে দেখবে। এটা প্র্যাকটিস ফিডব্যাক, চূড়ান্ত নম্বর তোমার শিক্ষক দেবেন।',aicheck_note:'AI হাতের লেখা ভুল পড়তে পারে। এটা প্র্যাকটিস ফিডব্যাক, চূড়ান্ত নম্বর নয়।',aicheck_set:'সেট বেছে নাও',aicheck_physics:'Physics SQ (প্রশ্ন ১–১০)',aicheck_bangla:'বাংলা CQ — আম-আঁটির ভেঁপু (প্রশ্ন ১)',aicheck_q:'প্রশ্ন',aicheck_photo:'তোমার উত্তরের ছবি',aicheck_check:'আমার উত্তর যাচাই করো',aicheck_checking:'যাচাই হচ্ছে… কয়েক সেকেন্ড লাগবে',aicheck_result:'ফলাফল',aicheck_correct:'সঠিক',aicheck_partial:'আংশিক সঠিক',aicheck_wrong:'ভুল',aicheck_out_of:'এর মধ্যে',aicheck_try:'আরেকটা যাচাই করো',aicheck_err:'যাচাই করা যায়নি। আবার চেষ্টা করো।',aicheck_err_nokey:'AI যাচাই এখনো চালু হয়নি — শিক্ষক শীঘ্রই চালু করবেন।',aicheck_err_timeout:'বেশি সময় লাগছে। ইন্টারনেট দেখে আবার চেষ্টা করো।',aicheck_no_photo:'আগে তোমার উত্তরের ছবি দাও।',
ask_name:'তোমার নাম (ঐচ্ছিক)',ask_name_ph:'যেমন: সাব্বির',ask_class:'ক্লাস',ask_subject:'বিষয়',ask_q:'তোমার প্রশ্ন',ask_q_ph:'তোমার প্রশ্ন এখানে লেখো…',ask_send:'প্রশ্ন পাঠাও',
ask_ok_t:'প্রশ্ন পাঠানো হয়েছে!',ask_ok_m:'ধন্যবাদ — তোমার শিক্ষক পড়বেন আর শীঘ্রই উত্তর দেবেন।',ask_err:'পাঠানো যায়নি। ইন্টারনেট দেখে আবার চেষ্টা করো।',
search_ph:'খুঁজুন: Chemical Bond, Digestion, Chapter 5, CQ',search_btn:'খুঁজুন',popular:'জনপ্রিয় খোঁজ',subjects:'বিষয়সমূহ',recent:'সম্প্রতি যোগ হয়েছে',
qbank_h:'প্রশ্ন ব্যাংক',qbank_sub:'CQ, SQ, MCQ, বোর্ড প্রশ্ন আর প্র্যাকটিস সেট। ক্লাস, বিষয়, অধ্যায় আর ধরন দিয়ে ফিল্টার করো।',
exam_h:'পরীক্ষার রিসোর্স',exam_sub:'মডেল টেস্ট, রিভিশন শিট, সাজেশন আর আগের বছরের প্রশ্ন।',
extra_h:'অতিরিক্ত রিসোর্স',extra_sub:'আরও এগিয়ে যাওয়ার জন্য বই, স্লাইড, ভিডিও আর দরকারি ওয়েবসাইট।',
wall_h:'দেয়ালের কথা',wall_sub:'মনে রাখার মতো কথা। ভাবার মতো প্রশ্ন। সাথে নেওয়ার মতো শব্দ।',
class_sub:'নোট, ওয়ার্কশিট, প্রশ্নসহ আরও অনেক কিছু — অধ্যায় অনুযায়ী সাজানো।',
search_h:'খুঁজুন',search_empty_t:'BEYOND খুঁজুন',search_empty_m:'শুরু করতে একটি বিষয়, অধ্যায় বা প্রশ্নের ধরন লেখো।',
no_results_t:'কোনো ফলাফল নেই',no_results_m:'ছোট শব্দ লিখে দেখো, বানান দেখে নাও, বা ফিল্টার মুছে ফেলো।',
nothing_t:'এখনো কিছু পাওয়া যায়নি',nothing_m:'অন্য শব্দ লিখে দেখো, বা ফিল্টার মুছে ফেলো।',
no_res_t:'এখনো কোনো রিসোর্স নেই',no_res_m:'নতুন কিছু যোগ হলেই এখানে দেখা যাবে।',
load_err_t:'রিসোর্স লোড করা যায়নি',load_err_m:'ইন্টারনেট সংযোগ দেখে',retry:'আবার চেষ্টা করো',
setup_t:'প্রায় প্রস্তুত',setup_m:'রিসোর্সের তালিকা এখনো যুক্ত করা হয়নি।',
clear:'ফিল্টার মুছুন',all:'সবগুলো',all_subjects:'সব বিষয়',resources:'{n} টি রিসোর্স',resources_one:'১ টি রিসোর্স',results_for:'“{q}” এর জন্য {n} টি ফলাফল',results_for_one:'“{q}” এর জন্য ১ টি ফলাফল',
view:'দেখুন',open:'খুলুন',download:'ডাউনলোড',soon:'লিংক শীঘ্রই আসছে',save:'সেভ করুন',saved:'সেভ করা',new:'নতুন',
on_wall:'দেয়ালে',footer:'একটি স্বাধীন শেখার জায়গা — জ্ঞান সবার জন্য সহজলভ্য হওয়া উচিত, এই বিশ্বাস থেকে তৈরি।',
empty_wall_t:'দেয়াল এখন শান্ত',empty_wall_m:'নতুন কথা এলে এখানে দেখা যাবে।',
saved_h:'সেভ করা রিসোর্স',saved_sub:'তোমার সেভ করা রিসোর্সগুলো, এই ব্রাউজারে রাখা আছে।',
saved_empty_t:'এখনো কিছু সেভ করোনি',saved_empty_m:'যেকোনো রিসোর্সে Save চাপলেই সেটা এখানে থাকবে।',
cls:'ক্লাস',subject:'বিষয়',chapter:'অধ্যায়',type:'ধরন' }
};
const store = { get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }, set(k,v){ try{ localStorage.setItem(k,v); }catch(e){} } };
/* Red tiles under the hero, like aapathshala's home: [page, label key, href, icon] */
const TILE_ICONS = {
book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
exam:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
pdf:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M9 13h6M9 17h6"/></svg>',
notice:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l18-7-7 18-2.5-7.5L3 11z"/></svg>',
chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>'
};
const TILES = [['qbank','tile_qbank','#qbank','book'],['class','tile_class','#courses','users'],['mcq','tile_exam','#mcq','exam'],['all','tile_pdf','#all','pdf'],['notice','tile_notice','#notice','notice'],['contact','tile_contact','#contact','chat']];
const tilesHtml = () => `<div class="tiles">${TILES.map(([,k,h,ic])=>`<a class="tile" href="${h}"><span class="tile-ic">${TILE_ICONS[ic]}</span><span>${t(k)}</span></a>`).join('')}</div>`;
const state = { res:[], wall:[], status:'loading', q:'', f:{}, lang: store.get('beyond-lang')==='en' ? 'en' : 'bn', mcq:{ setId:null, answers:{}, submitted:false, name:'', phase:'sets', mode:null, proctorSummary:null } };
const mcqSet = () => MCQ_SETS.find(s=>s.id===state.mcq.setId) || null;
const mcqLast = id => { try{ const v=JSON.parse(store.get('beyond-mcq-last')||'{}'); return v[id]||null; }catch(e){ return null; } };
const mcqSaveLast = (id,score,total) => { try{ const v=JSON.parse(store.get('beyond-mcq-last')||'{}'); v[id]={score,total,at:Date.now()}; store.set('beyond-mcq-last',JSON.stringify(v)); }catch(e){} };

/* ---------- MCQ camera proctoring (on-device only) ----------
   Browser version of the Python/OpenCV/MediaPipe cheating detector.
   MediaPipe Face Mesh runs locally; no frame, photo or video leaves
   the student's device. A violation must last 1.5 seconds before an
   alert is logged, so a quick glance does not count. */
const PROCTOR = {
  /* Precise, forgiving detection: a brief head turn (asking for paper,
     picking up a fallen pad, stretching) is only a soft warning. An
     alert needs a long hold, an extreme pose, head+eyes together, or
     the same glance repeated many times in a minute. */
  HOLD_MS: { no_face:3000, multiple:2500, head_turned:4500, head_down:6000,
             head_up:4500, eyes_away:4000, combined:2500, repeated:0 },
  EXTREME_HOLD_MS: 1800,
  BEEP_COOLDOWN_MS: 2500,
  CALIBRATION_FRAMES: 45,
  YAW_LIMIT: 0.15, YAW_EXTREME: 0.24,
  PITCH_LIMIT: 0.14, PITCH_EXTREME: 0.23,
  GAZE_LIMIT: 0.18, GAZE_EXTREME: 0.28,
  REPEAT_COUNT: 5, REPEAT_WINDOW_MS: 60000,
  CDN: 'https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh@0.4.1633559619'
};
const proctor = {
  stream:null, video:null, mesh:null, raf:0, busy:false, lastSent:0,
  status:'idle', reason:'', detail:'', calib:[], base:null,
  violationSince:0, alertLogged:false, lastBeep:0, alerts:[], risk:0,
  lastTick:0, audio:null, starting:false, smooth:null, glances:[],
  episodeReason:'', errorKey:'', errorDetail:'', sendFails:0
};
function proctorReset(){
  proctor.status='idle'; proctor.reason=''; proctor.detail='';
  proctor.calib=[]; proctor.base=null; proctor.violationSince=0;
  proctor.alertLogged=false; proctor.lastBeep=0; proctor.alerts=[];
  proctor.risk=0; proctor.lastTick=0; proctor.smooth=null; proctor.glances=[];
  proctor.episodeReason=''; proctor.errorKey=''; proctor.errorDetail=''; proctor.sendFails=0;
}
function proctorStop(){
  if(proctor.raf) cancelAnimationFrame(proctor.raf);
  proctor.raf=0; proctor.busy=false;
  if(proctor.stream) proctor.stream.getTracks().forEach(tr=>{ try{ tr.stop(); }catch(e){} });
  proctor.stream=null;
  if(proctor.video){ try{ proctor.video.pause(); }catch(e){} proctor.video.srcObject=null; }
  if(proctor.mesh && proctor.mesh.close){ try{ proctor.mesh.close(); }catch(e){} }
  proctor.mesh=null; proctor.starting=false;
  if(proctor.status!=='error') proctor.status='idle';
}
function proctorSummary(){
  return { alerts: proctor.alerts.slice(), risk: Math.round(proctor.risk) };
}
function proctorBeep(){
  try{
    const AC = window.AudioContext || window.webkitAudioContext;
    if(!AC) return;
    if(!proctor.audio) proctor.audio = new AC();
    if(proctor.audio.state==='suspended') proctor.audio.resume();
    const ctx=proctor.audio, osc=ctx.createOscillator(), gain=ctx.createGain();
    osc.type='sine'; osc.frequency.value=1000;
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime+0.35);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime+0.36);
    if(navigator.vibrate) navigator.vibrate(120);
  }catch(e){}
}
function proctorLoadMesh(){
  if(window.FaceMesh) return Promise.resolve();
  return new Promise((resolve,reject)=>{
    const old=document.querySelector('script[data-beyond-facemesh]');
    if(old){ old.addEventListener('load',resolve,{once:true}); old.addEventListener('error',reject,{once:true}); return; }
    const sc=document.createElement('script');
    sc.src=PROCTOR.CDN+'/face_mesh.js';
    sc.async=true; sc.dataset.beyondFacemesh='1';
    sc.onload=resolve; sc.onerror=reject;
    document.head.appendChild(sc);
    setTimeout(()=>{ if(!window.FaceMesh) reject(new Error('FaceMesh load timeout')); },20000);
  });
}
function proctorMetrics(lm){
  const nose=lm[1], left=lm[234], right=lm[454], top=lm[10], chin=lm[152];
  const yaw=(nose.x-left.x)/Math.max(right.x-left.x,0.001);
  const pitch=(nose.y-top.y)/Math.max(chin.y-top.y,0.001);
  const lRatio=(lm[468].x-lm[33].x)/Math.max(lm[133].x-lm[33].x,0.001);
  const rRatio=(lm[473].x-lm[362].x)/Math.max(lm[263].x-lm[362].x,0.001);
  return { yaw, pitch, gaze:(lRatio+rRatio)/2 };
}
function proctorReasonText(key){ return key ? t('proctor_'+key) : ''; }
function proctorPaint(){
  const box=document.getElementById('proctorBox');
  if(!box) return;
  const statusEl=document.getElementById('proctorStatus');
  const metaEl=document.getElementById('proctorMeta');
  const riskEl=document.getElementById('proctorRiskFill');
  let label=t('proctor_normal'), cls='ok';
  if(proctor.status==='starting'){ label=t('proctor_starting'); cls='warn'; }
  else if(proctor.status==='calibrating'){ label=t('proctor_calibrating')+' '+num(Math.min(proctor.calib.length,PROCTOR.CALIBRATION_FRAMES))+'/'+num(PROCTOR.CALIBRATION_FRAMES); cls='warn'; }
  else if(proctor.status==='error'){ label=t('proctor_error'); cls='bad'; }
  else if(proctor.reason && proctor.alertLogged){ label=t('proctor_alert')+': '+proctorReasonText(proctor.reason); cls='bad'; }
  else if(proctor.reason){ label=t('proctor_warning')+': '+proctorReasonText(proctor.reason); cls='warn'; }
  box.className='proctor-box '+cls;
  if(statusEl) statusEl.textContent=label;
  if(metaEl) metaEl.textContent=t('proctor_alerts')+': '+num(proctor.alerts.length)+' · '+t('proctor_risk')+': '+num(Math.round(proctor.risk))+'%'+(proctor.detail?' · '+proctor.detail:'');
  if(riskEl){ riskEl.style.width=Math.round(proctor.risk)+'%'; riskEl.className=proctor.risk<35?'low':proctor.risk<70?'mid':'high'; }
}
function proctorAttach(){
  const el=document.getElementById('proctorVideo');
  if(el && proctor.stream && el.srcObject!==proctor.stream){
    el.srcObject=proctor.stream;
    el.play().catch(()=>{});
  }
  proctorPaint();
}
function proctorLog(key){
  proctor.alerts.push({ key, at:new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',second:'2-digit'}) });
}
function proctorOnResults(res){
  if(!proctor.stream) return;
  const faces=(res && res.multiFaceLandmarks) || [];
  const now=performance.now();
  const dt=proctor.lastTick ? Math.min(0.5,(now-proctor.lastTick)/1000) : 0;
  proctor.lastTick=now;
  let reason='', level=0; /* 1 = soft warning only, 2 = alert-worthy */
  proctor.detail='';
  if(faces.length===0){ reason='no_face'; level=2; }
  else if(faces.length>1){ reason='multiple'; level=2; }
  if(faces.length===1){
    const raw=proctorMetrics(faces[0]);
    /* Smooth the pose so one noisy frame cannot trigger anything. */
    if(!proctor.smooth) proctor.smooth={...raw};
    else for(const k of ['yaw','pitch','gaze']) proctor.smooth[k]+= (raw[k]-proctor.smooth[k])*0.35;
    const m=proctor.smooth;
    if(proctor.status==='calibrating'){
      proctor.calib.push({...raw});
      if(proctor.calib.length>=PROCTOR.CALIBRATION_FRAMES){
        const med=k=>{ const a=proctor.calib.map(x=>x[k]).sort((x,y)=>x-y); return a[Math.floor(a.length/2)]; };
        proctor.base={ yaw:med('yaw'), pitch:med('pitch'), gaze:med('gaze') };
        proctor.smooth={...proctor.base};
        proctor.status='ready'; proctor.reason=''; proctor.violationSince=0; proctor.alertLogged=false;
        if(state.mcq.phase==='setup'){ state.mcq.phase='exam'; render(); window.scrollTo(0,0); return; }
      }
    }else if(proctor.base){
      const dy=m.yaw-proctor.base.yaw, dp=m.pitch-proctor.base.pitch, dg=m.gaze-proctor.base.gaze;
      const ay=Math.abs(dy), ap=Math.abs(dp), ag=Math.abs(dg);
      const headOff=ay>PROCTOR.YAW_LIMIT, eyesOff=ag>PROCTOR.GAZE_LIMIT;
      if(headOff && eyesOff && Math.sign(dy)===Math.sign(dg)){
        /* Head AND eyes turned the same way: much stronger signal than
           either alone, so it needs a shorter hold. */
        reason='combined'; level=(ay>PROCTOR.YAW_EXTREME||ag>PROCTOR.GAZE_EXTREME)?3:2;
      }else if(headOff){ reason='head_turned'; level=ay>PROCTOR.YAW_EXTREME?3:1; }
      else if(dp>PROCTOR.PITCH_LIMIT){ reason='head_down'; level=dp>PROCTOR.PITCH_EXTREME?2:1; }
      else if(dp<-PROCTOR.PITCH_LIMIT){ reason='head_up'; level=-dp>PROCTOR.PITCH_EXTREME?2:1; }
      else if(eyesOff){ reason='eyes_away'; level=ag>PROCTOR.GAZE_EXTREME?2:1; }
      proctor.detail='yaw '+dy.toFixed(2)+' · pitch '+dp.toFixed(2)+' · gaze '+dg.toFixed(2);
    }
  }else{
    proctor.smooth=null;
  }
  if(proctor.status==='calibrating'){
    proctor.reason=faces.length===1?'':reason;
    proctorPaint();
    return;
  }
  /* Episode tracking: count finished glances for the repeated pattern. */
  if(reason && reason!==proctor.episodeReason){
    proctor.episodeReason=reason; proctor.violationSince=now; proctor.alertLogged=false;
  }
  if(!reason && proctor.episodeReason){
    const held=now-proctor.violationSince;
    if(held>=700 && held< (PROCTOR.HOLD_MS[proctor.episodeReason]||4000)){
      proctor.glances.push(now);
      proctor.glances=proctor.glances.filter(ts=>now-ts<=PROCTOR.REPEAT_WINDOW_MS);
      if(proctor.glances.length>=PROCTOR.REPEAT_COUNT){
        proctorLog('repeated'); proctorBeep();
        proctor.risk=Math.min(100,proctor.risk+15);
        proctor.glances=[];
      }
    }
    proctor.episodeReason=''; proctor.violationSince=0; proctor.alertLogged=false;
  }
  proctor.reason=reason;
  if(reason){
    const hold = level>=3 ? PROCTOR.EXTREME_HOLD_MS
               : level===2 ? (PROCTOR.HOLD_MS[reason]||3000)
               : (PROCTOR.HOLD_MS[reason]||4500);
    /* Mild poses raise risk very slowly; strong ones faster. */
    proctor.risk=Math.min(100,proctor.risk+dt*(level>=3?18:level===2?10:3));
    if(now-proctor.violationSince>=hold){
      if(!proctor.alertLogged){ proctor.alertLogged=true; proctorLog(reason); }
      if(now-proctor.lastBeep>=PROCTOR.BEEP_COOLDOWN_MS){ proctor.lastBeep=now; proctorBeep(); }
    }
  }else{
    proctor.risk=Math.max(0,proctor.risk-dt*12);
  }
  proctorPaint();
}
async function proctorLoop(ts){
  if(!proctor.stream || !proctor.mesh || !proctor.video) return;
  proctor.raf=requestAnimationFrame(proctorLoop);
  if(proctor.busy || ts-proctor.lastSent<90 || proctor.video.readyState<2) return;
  proctor.busy=true; proctor.lastSent=ts;
  try{ await proctor.mesh.send({ image: proctor.video }); proctor.sendFails=0; }
  catch(e){
    proctor.sendFails++;
    if(proctor.sendFails>=30 && state.mcq.phase!=='result'){
      proctorStop(); proctor.status='error'; proctor.errorKey='proctor_err_model';
      proctor.errorDetail=String(e&&e.message||e); state.mcq.phase='setup'; render(); return;
    }
  }
  proctor.busy=false;
}
async function proctorGetCamera(){
  const tries=[
    { video:{ facingMode:{ideal:'user'}, width:{ideal:640}, height:{ideal:480} }, audio:false },
    { video:true, audio:false }
  ];
  let lastErr=null;
  for(const c of tries){
    try{ return await navigator.mediaDevices.getUserMedia(c); }
    catch(e){ lastErr=e; if(e && (e.name==='NotAllowedError'||e.name==='SecurityError')) break; }
  }
  throw lastErr || new Error('Camera unavailable');
}
function proctorErrorKey(e, stage){
  if(stage==='model') return 'proctor_err_model';
  const n=e&&e.name;
  if(n==='NotAllowedError'||n==='SecurityError') return 'proctor_err_permission';
  if(n==='NotFoundError'||n==='OverconstrainedError') return 'proctor_err_notfound';
  if(n==='NotReadableError'||n==='AbortError') return 'proctor_err_busy';
  return 'proctor_error';
}
async function proctorStart(){
  if(proctor.starting || proctor.stream) return;
  if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia){
    proctor.status='error'; proctor.errorKey='proctor_unsupported'; state.mcq.phase='setup'; render(); return;
  }
  /* Keep earlier alerts if the camera is restarted mid-exam. */
  proctor.calib=[]; proctor.base=null; proctor.reason=''; proctor.detail='';
  proctor.violationSince=0; proctor.alertLogged=false; proctor.lastTick=0;
  proctor.smooth=null; proctor.episodeReason=''; proctor.errorKey=''; proctor.errorDetail=''; proctor.sendFails=0;
  proctor.starting=true; proctor.status='starting'; render();
  let stage='camera';
  try{
    proctor.stream=await proctorGetCamera();
    stage='model';
    await proctorLoadMesh();
    proctor.video=document.createElement('video');
    proctor.video.muted=true; proctor.video.playsInline=true; proctor.video.srcObject=proctor.stream;
    await proctor.video.play();
    proctor.stream.getVideoTracks().forEach(tr=>tr.addEventListener('ended',()=>{
      if(state.mcq.phase==='exam' && !state.mcq.submitted){
        proctorLog('camera_off'); proctorBeep();
        state.mcq.phase='setup'; proctorStop(); proctor.status='error'; proctor.errorKey='proctor_error'; render();
      }
    }));
    proctor.mesh=new window.FaceMesh({ locateFile:file=>PROCTOR.CDN+'/'+file });
    proctor.mesh.setOptions({ maxNumFaces:3, refineLandmarks:true, minDetectionConfidence:0.6, minTrackingConfidence:0.6 });
    proctor.mesh.onResults(proctorOnResults);
    proctor.status='calibrating'; proctor.starting=false;
    render();
    proctor.raf=requestAnimationFrame(proctorLoop);
  }catch(e){
    const key=proctorErrorKey(e,stage);
    proctorStop(); proctor.status='error'; proctor.errorKey=key;
    proctor.errorDetail=(e&&e.name?e.name+': ':'')+String(e&&e.message||e||'');
    state.mcq.phase='setup'; render();
  }
}
function proctorRecalibrate(){
  if(!proctor.stream) return;
  proctor.calib=[]; proctor.base=null; proctor.status='calibrating';
  proctor.reason=''; proctor.violationSince=0; proctor.alertLogged=false;
  proctor.smooth=null; proctor.episodeReason='';
  proctorPaint();
}
function proctorPanelHtml(setup){
  return `<div id="proctorBox" class="proctor-box warn">
    <video id="proctorVideo" class="proctor-video" autoplay muted playsinline></video>
    <div class="proctor-info"><strong id="proctorStatus">${setup?t('proctor_calibrating'):t('proctor_normal')}</strong>
    <span id="proctorMeta">${t('proctor_alerts')}: ${num(0)} · ${t('proctor_risk')}: ${num(0)}%</span>
    <div class="proctor-risk"><i id="proctorRiskFill" class="low"></i></div></div>
    ${setup?'':`<button type="button" class="btn ghost proctor-recal" data-proctor-recalibrate>${t('proctor_recalibrate')}</button>`}
  </div>`;
}
document.addEventListener('visibilitychange',()=>{
  if(document.hidden && state.mcq.phase==='exam' && !state.mcq.submitted && proctor.stream){
    proctor.reason='tab'; proctor.alertLogged=true; proctorLog('tab'); proctor.risk=Math.min(100,proctor.risk+20);
  }else if(!document.hidden && proctor.reason==='tab'){
    proctorBeep(); proctorPaint();
  }
});

/* AI Check (pilot): question texts only — the answer keys live in
   api/check.js on the server and are never sent to the browser. */
const AI_PHYSICS_QS = ['What is electric induction?','What is meant by electric potential?','What is meant by potential difference?','What is meant by a capacitor?','What is meant by electric intensity?','What is meant by electric field lines?','What is meant by electric field?','What is meant by measurement?','What is meant by fundamental quantity?','What is meant by the unit of measurement?'];
const ai = { set:'physics-sq', q:1, photo:null, result:null, status:'' };
function aiDownscale(file, done){
  const rd = new FileReader();
  rd.onload = () => {
    const img = new Image();
    img.onload = () => {
      const max = 1600, s = Math.min(1, max / Math.max(img.width, img.height));
      const cv = document.createElement('canvas');
      cv.width = Math.round(img.width * s); cv.height = Math.round(img.height * s);
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
      done(cv.toDataURL('image/jpeg', 0.82));
    };
    img.onerror = () => done(rd.result);
    img.src = rd.result;
  };
  rd.readAsDataURL(file);
}
async function runAiCheck(){
  if(!ai.photo){ ai.status='nophoto'; return render(); }
  ai.status='checking'; ai.result=null; render();
  const ctrl = new AbortController();
  const to = setTimeout(()=>ctrl.abort(), 25000);
  try{
    const r = await fetch('/api/check', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({ set:ai.set, q:ai.q, image:ai.photo, mime:'image/jpeg' }), signal:ctrl.signal });
    const d = await r.json().catch(()=>({}));
    if(!r.ok) ai.status = d.error==='not_configured' ? 'nokey' : d.error==='timeout' ? 'timeout' : 'error';
    else { ai.result = d; ai.status = 'done'; }
  }catch(e){ ai.status = 'timeout'; }
  clearTimeout(to); render(); window.scrollTo(0,0);
}
const t = (k,v) => { let s=(STR[state.lang]&&STR[state.lang][k])||STR.en[k]||k; if(v) for(const key in v) s=s.split('{'+key+'}').join(v[key]); return s; };
const num = n => state.lang==='bn' ? String(n).replace(/[0-9]/g,d=>'০১২৩৪৫৬৭৮৯'[d]) : String(n);
const rc = n => n===1 ? t('resources_one') : t('resources',{n});
const rf = (n,q) => n===1 ? t('results_for_one',{q}) : t('results_for',{n,q});
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- bookmarks (saved in this browser) ---------- */
const savedIds = () => { try{ const v=JSON.parse(store.get('beyond-saved')||'[]'); return Array.isArray(v)?v:[]; }catch(e){ return []; } };
const isSaved = id => savedIds().indexOf(id)>=0;
function toggleSave(id){ const s=savedIds(); const i=s.indexOf(id); if(i>=0) s.splice(i,1); else s.push(id); store.set('beyond-saved',JSON.stringify(s)); render(); }

/* ---------- data ---------- */
function parseCSV(t){
  const rows=[]; let r=[], c='', q=false;
  for(let i=0;i<t.length;i++){
    const ch=t[i];
    if(q){ if(ch==='"'){ if(t[i+1]==='"'){c+='"';i++;} else q=false; } else c+=ch; }
    else if(ch==='"') q=true;
    else if(ch===','){ r.push(c); c=''; }
    else if(ch==='\n'||ch==='\r'){ if(ch==='\r'&&t[i+1]==='\n') i++; r.push(c); rows.push(r); r=[]; c=''; }
    else c+=ch;
  }
  if(c||r.length){ r.push(c); rows.push(r); }
  return rows;
}
/* Header aliases so small wording changes in the sheet still match. */
const ALIAS = { url:'fileurl', link:'fileurl', file:'fileurl', type:'resourcetype', date:'uploaddate', publishdate:'publicationdate', visible:'visibility', show:'visibility' };
const normKey = h => { const k=String(h).replace(/^\uFEFF/,'').toLowerCase().replace(/[^a-z]/g,''); return ALIAS[k]||k; };
async function getCSV(url){
  const res=await fetch(url,{cache:'no-store'});
  if(!res.ok) throw new Error('HTTP '+res.status+' for '+url);
  const type=res.headers.get('content-type')||'';
  if(!/csv|text\/plain/i.test(type)) throw new Error('Not CSV ('+type+') for '+url);
  const rows=parseCSV(await res.text());
  if(!rows.length||!rows[0].map(normKey).includes('title')) throw new Error('No "Title" header in '+url);
  return rows;
}
async function fetchTab(tab,gid){
  const base=`https://docs.google.com/spreadsheets/d/${CONFIG.SHEET_ID}`;
  /* gviz: headers=1 stops Google merging data rows into the header row. */
  const gviz=`${base}/gviz/tq?tqx=out:csv&headers=1&sheet=${encodeURIComponent(tab)}`;
  let rows;
  if(gid){
    try{ rows=await getCSV(`${base}/export?format=csv&gid=${encodeURIComponent(gid)}`); }
    catch(e){ console.warn('Export failed, using gviz:',e.message); }
  }
  if(!rows) rows=await getCSV(gviz);
  const keys=rows[0].map(normKey);
  return rows.slice(1).map(r=>{ const o={}; keys.forEach((k,i)=>{ if(k&&!(k in o&&o[k])) o[k]=(r[i]||'').trim(); }); return o; });
}
const SHOW=['yes','y','true','show','visible','1'];
const isOn = v => SHOW.includes((v||'').toLowerCase());
const yes = v => ['yes','y','true','1'].includes((v||'').toLowerCase());
function pd(s){
  if(!s) return 0; s=s.trim();
  let m=s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/); if(m) return Date.UTC(+m[1],m[2]-1,+m[3]);
  m=s.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})/); if(m) return Date.UTC(+m[3],m[2]-1,+m[1]);
  const t2=Date.parse(s); return isNaN(t2)?0:t2;
}
const fmt = d => d ? new Date(d).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}) : '';
function subjectGroup(raw){
  const t2=String(raw||'').trim().toLowerCase(), k=t2.replace(/[^a-z]/g,'');
  for(const s of SUBJECTS){
    const names=[s.toLowerCase(),...(SUB_ALIAS[s]||[])];
    if(names.some(n=>/^[a-z]+$/.test(n)?k.startsWith(n):t2.startsWith(n))) return s;
  }
  return OTHER;
}
function mapRes(o){
  const cm=(o.class||'').match(/\b(8|9|10)\b/);
  const sub=SUBJECTS.find(s=>s.toLowerCase()===(o.subject||'').toLowerCase())||o.subject;
  return { id:o.id, title:o.title, cls:cm?cm[1]:'', subject:sub, grp:subjectGroup(o.subject), chapter:o.chapter, cat:o.category, type:o.resourcetype,
    desc:o.description, kw:o.keywords, url:o.fileurl, date:pd(o.uploaddate), feat:yes(o.featured), on:isOn(o.visibility) };
}
function kind(r){ const c=(r.cat||'').toLowerCase(); return c.includes('question')?'qbank':c.includes('exam')?'exam':c.includes('extra')?'extra':'class'; }
const byDate = (a,b) => b.date-a.date;
async function load(){
  state.status='loading'; render();
  if(CONFIG.SHEET_ID.startsWith('PASTE')){ state.status='setup'; render(); return; }
  try{
    const [r,w]=await Promise.all([fetchTab(CONFIG.RES_TAB,CONFIG.RES_GID),fetchTab(CONFIG.WALL_TAB,CONFIG.WALL_GID)]);
    state.res=r.filter(o=>o.title).map((o,i)=>({...mapRes(o),_i:i})).filter(x=>x.on).sort((a,b)=>b.date-a.date||b._i-a._i);
    state.wall=w.filter(o=>o.title&&o.content).map(o=>({id:o.id,title:o.title,content:o.content,cat:o.category,date:pd(o.publicationdate||o.uploaddate),feat:yes(o.featured),on:isOn(o.visibility)})).filter(x=>x.on).sort(byDate);
    state.status='ok';
  }catch(e){ console.error(e); state.status='error'; }
  render();
}

/* ---------- smart links ---------- */
function links(url){
  url=(url||'').trim(); if(!url) return {};
  const d=url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]{10,})/);
  if(d) return { view:`https://drive.google.com/file/d/${d[1]}/preview`, dl:`https://drive.google.com/uc?export=download&id=${d[1]}` };
  if(/docs\.google\.com\/(document|presentation|spreadsheets)\//.test(url))
    return { view:url.replace(/\/(edit|view|preview)?([?#].*)?$/,'/preview') };
  return /^https?:\/\//i.test(url) ? { view:url } : {};
}

/* ---------- pieces ---------- */
const subSlug = s => (String(s||'Others').toLowerCase().replace(/[^a-z]/g,'') || 'others');
const isNew = r => !!r.date && r.date <= Date.now()+864e5 && Date.now()-r.date <= NEW_DAYS*864e5;
const empty = (tt,mm) => `<div class="empty"><strong>${tt}</strong>${mm}</div>`;
const skeleton = n => `<div class="grid">${'<div class="sk"></div>'.repeat(n)}</div>`;
function card(r){
  const l=links(r.url);
  const ch=r.chapter?(/^\d+$/.test(r.chapter)?t('chapter')+' '+num(r.chapter):r.chapter):'';
  const meta=[r.cls?t('cls')+' '+num(r.cls):'',r.subject,ch].filter(Boolean).join(' · ');
  const open = l.view ? `<a class="btn" href="${esc(l.view)}" target="_blank" rel="noopener noreferrer">${l.dl?t('view'):t('open')}</a>` : '<span class="soon">'+t('soon')+'</span>';
  const dl = l.dl ? `<a class="btn ghost" href="${esc(l.dl)}" target="_blank" rel="noopener noreferrer">${t('download')}</a>` : '';
  const sv = `<button type="button" class="btn ghost save${isSaved(r.id)?' on':''}" data-save="${esc(r.id)}" aria-pressed="${isSaved(r.id)}">${isSaved(r.id)?'★ '+t('saved'):'☆ '+t('save')}</button>`;
  return `<article class="card"><div class="row"><span class="badges"><span class="badge sb-${subSlug(r.grp)}">${esc(r.type||r.cat||'Resource')}</span>${isNew(r)?`<span class="new">${t('new')}</span>`:''}</span><time>${fmt(r.date)}</time></div>
  <h3>${esc(r.title)}</h3><p class="meta">${esc(meta)}</p>${r.desc?`<p class="desc">${esc(r.desc)}</p>`:''}<div class="actions">${open}${dl}${sv}</div></article>`;
}
function wallCard(w){
  return `<article class="wc${w.feat?' feat':''}"><span class="cat">${esc(w.cat)}</span><h3>${esc(w.title)}</h3><p>${esc(w.content).replace(/\n/g,'<br>')}</p>${w.date?`<time>${fmt(w.date)}</time>`:''}</article>`;
}
/* Empty values are dropped, so a blank chapter can no longer add a second "All" option. */
const uniq = (items,k) => [...new Set(items.map(r=>r[k]).filter(Boolean))].sort((a,b)=>String(a).localeCompare(String(b),undefined,{numeric:true}));
function bar(v,items,fields,f,extra=''){
  const sel=fields.map(k=>`<label>${t(k)}<select data-v="${v}" data-k="${k}"><option value="">${t('all')}</option>${uniq(items,k).map(o=>`<option${f[k]===String(o)?' selected':''} value="${esc(o)}">${esc(k==='cls'?t('cls')+' '+num(o):k==='chapter'?num(o):o)}</option>`).join('')}</select></label>`).join('');
  return `<div class="filters">${sel}${extra}<button class="link" data-clear="${v}">${t('clear')}</button></div>`;
}
function listView(v,items,fields,head,sub,pre=''){
  const f=state.f[v]||(state.f[v]={});
  let shown=items.filter(r=>fields.every(k=>!f[k]||String(r[k])===f[k]));
  const sort=f.sort||'new';
  if(sort==='az') shown=[...shown].sort((a,b)=>String(a.title).localeCompare(String(b.title)));
  const sortSel=`<label>${t('sort')}<select data-v="${v}" data-sort><option value="new"${sort==='new'?' selected':''}>${t('sort_new')}</option><option value="az"${sort==='az'?' selected':''}>${t('sort_az')}</option></select></label>`;
  return `<section class="wrap"><h1>${head}</h1><p class="sub">${sub}</p>${pre}${bar(v,items,fields,f,sortSel)}
  <p class="count">${rc(shown.length)}</p>${shown.length?`<div class="grid">${shown.map(card).join('')}</div>`:empty(t('nothing_t'),t('nothing_m'))}</section>`;
}
const sform = (cls='') => `<form class="sform ${cls}" role="search"><input type="search" name="q" value="${esc(state.q)}" placeholder="${esc(t('search_ph'))}" aria-label="Search BEYOND" autocomplete="off"><button type="submit">${t('search_btn')}</button></form>`;

/* ---------- views ---------- */
const V = {
  home(){
    const recent=state.res.slice(0,CONFIG.RECENT);
    const quick=[['class8','nav_class8'],['class9','nav_class9'],['class10','nav_class10'],['all','nav_all'],['qbank','nav_qbank'],['mcq','nav_mcq'],['routine','nav_routine'],['exam','nav_exam'],['extra','nav_extra'],['ask','nav_ask'],['submit','nav_submit'],['aicheck','nav_aicheck'],['contact','nav_contact']];
    const cls=n=>`<div class="cls"><h3>${t('cls')} ${num(n)}</h3><div class="subs rail" data-rail="subs">${ALL_SUBJECTS.map(s=>`<button class="sc sb-${subSlug(s)}" data-go="class${n}" data-sub="${s}"><small>${t('cls')} ${num(n)}</small>${s}</button>`).join('')}</div></div>`;
    const sctl=`<div class="sctl"><button type="button" class="snav prev" data-s-prev aria-label="Previous">‹</button><span class="sdots" data-s-dots></span><button type="button" class="snav next" data-s-next aria-label="Next">›</button></div>`;
    const pop=`<div class="pop"><span>${t('popular')}</span>${POP.map(q=>`<button type="button" data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div>`;
    /* BEYOND Notice — like AAPathshala's "Pathshala Barta": the newest
       resources, so students see what's new at a glance. */
    const notices=state.res.slice(0,5);
    const noticeHtml = state.status==='loading' ? skeleton(1)
      : notices.length ? `<div class="ticker">${notices.map(r=>`<a href="#all">• ${esc(r.title)}</a>`).join('')}</div>`
      : `<p class="sub">${t('notice_empty')}</p>`;
    const courseCard=n=>{
      const count=state.res.filter(r=>r.cls===String(n)).length;
      const subs=[...new Set(state.res.filter(r=>r.cls===String(n)).map(r=>r.grp))].filter(Boolean);
      return `<article class="course course-c${n}" data-href="#class${n}"><span class="course-n">${num(n)}</span><h3>${t('cls')} ${num(n)}</h3>
      <p>${state.status==='ok'?rc(count):'…'}${subs.length?' · '+subs.join(', '):''}</p>
      <a class="btn" href="#class${n}">${t('cls')} ${num(n)} →</a></article>`;
    };
    return `<section class="hero"><div class="in"><h1>${t('hero_h2')}</h1><h2>${t('hero_tag')}</h2>
    <p>${t('hero_p')}</p>${sform()}${pop}</div></section>
    <section class="wrap tiles-wrap">${tilesHtml()}</section>
    <section class="wrap cd-strip-wrap"><a class="cd cd-strip" href="#routine" data-cd><span class="cd-tag">${t('routine_h')}</span>${cdInner()}</a></section>
    <section class="notice" id="notice"><div class="wrap"><h2>📢 ${t('notice_h')}</h2>${noticeHtml}</div></section>
    <section class="wrap" id="courses"><div class="quick">${quick.map(([h,k])=>`<a class="qa" href="#${h}">${t(k)}</a>`).join('')}</div>
    <h2>${t('courses_h')}</h2><p class="sub">${t('courses_sub')}</p>
    <div class="slider-wrap" data-slider="courses"><div class="course-grid rail" data-track>${courseCard(8)}${courseCard(9)}${courseCard(10)}
    <article class="course mcq-card" data-href="#mcq"><span class="course-n">?</span><h3>${t('nav_mcq')}</h3>
    <p>${t('mcq_sub')}</p><a class="btn" href="#mcq">${t('mcq_start')}</a></article></div>${sctl}</div>
    <h2>${t('subjects')}</h2>${cls(8)}${cls(9)}${cls(10)}
    <div class="sec"><h2>${t('recent')}</h2></div>${body(recent.length?`<div class="slider-wrap" data-slider="recent"><div class="grid rail" data-track>${recent.map(card).join('')}</div>${sctl}</div>`:empty(t('no_res_t'),t('no_res_m')),CONFIG.RECENT)}<p class="more"><a href="#all">${t('view_all')}</a></p></section>`;
  },
  classView(n){
    const v='class'+n, f=state.f[v]||(state.f[v]={});
    /* Show every resource of this class here, whatever its category is.
       (Before, only "Class Resources" were shown, so e.g. the Bangla
       suggestions — Category "Exam Resources" — never appeared under Bangla.) */
    const all=state.res.filter(r=>r.cls===String(n));
    const items=all.filter(r=>!f.subject||r.grp===f.subject);
    const chips=`<div class="chips rail" data-rail="chips">${['',...ALL_SUBJECTS].map(s=>`<button class="chip sb-${subSlug(s)}${(f.subject||'')===s?' on':''}" data-chip="${v}" data-sub="${s}">${s||t('all_subjects')}</button>`).join('')}</div>`;
    return listView(v,items,['chapter','type'],t('cls')+' '+num(n),t('class_sub'),chips);
  },
  qbank(){ return listView('qbank',state.res.filter(r=>kind(r)==='qbank'),['cls','subject','chapter','type'],t('qbank_h'),t('qbank_sub')); },
  /* All Files: every resource in one place. */
  all(){ return listView('all',state.res,['cls','subject','chapter','type'],t('all_h'),t('all_sub')); },
  exam(){ return listView('exam',state.res.filter(r=>kind(r)==='exam'),['cls','subject','type'],t('exam_h'),t('exam_sub')); },
  extra(){ return listView('extra',state.res.filter(r=>kind(r)==='extra'),['type'],t('extra_h'),t('extra_sub')); },
  wall(){
    const f=state.f.wall||(state.f.wall={});
    const items=state.wall.filter(w=>!f.cat||w.cat===f.cat);
    const sorted=[...items.filter(w=>w.feat),...items.filter(w=>!w.feat)];
    const chips=`<div class="chips rail" data-rail="chips">${['',...WALL_CATS].map(c=>`<button class="chip${(f.cat||'')===c?' on':''}" data-wcat="${esc(c)}">${esc(c||t('all'))}</button>`).join('')}</div>`;
    return `<section class="wrap"><h1>${t('wall_h')}</h1><p class="sub">${t('wall_sub')}</p>${chips}
    ${body(sorted.length?`<div class="wall">${sorted.map(wallCard).join('')}</div>`:empty(t('empty_wall_t'),t('empty_wall_m')),2)}</section>`;
  },
  /* Ask Your Teacher: the real Google Form embedded in the page.
     Posting to formResponse from our own form never landed (Google
     silently drops posts that don't come from its own form page —
     fetch and hidden-iframe posts both failed in tests), while
     submitting on the Google Form page itself always lands. So the
     Ask page embeds the form directly; answers land in its
     Responses tab. */
  ask(){
    const GF='https://docs.google.com/forms/d/e/1FAIpQLSdsyC6OU35gbcDId3SC5JY8Gb-rp8RHGwzmRqCGeGX3iJP_Bg/viewform?embedded=true';
    return `<section class="wrap narrow"><h1>${t('ask_h')}</h1><p class="sub">${t('ask_sub')}</p>
    <iframe class="gform-embed" src="${GF}" width="100%" height="820" frameborder="0" marginheight="0" marginwidth="0">Loading…</iframe></section>`;
  },
  /* Submit Solved Copy: the real Google Form embedded in the page
     (same lesson as Ask Your Teacher — only submissions made on
     Google's own form page land in Responses). Students upload a
     photo/PDF of their handwritten solved copy; answers land in the
     "Solved Copy জমা দাও — BEYOND" form's Responses tab. */
  submit(){
    const GF='https://docs.google.com/forms/d/e/1FAIpQLSfB6nrVIKcFLUmVqLsHn31diC1ih6H7DiWf0bEIFCi9K74dRw/viewform?embedded=true';
    return `<section class="wrap narrow"><h1>${t('submit_h')}</h1><p class="sub">${t('submit_sub')}</p>
    <iframe class="gform-embed" src="${GF}" width="100%" height="1000" frameborder="0" marginheight="0" marginwidth="0">Loading…</iframe></section>`;
  },
  /* AI Check (pilot): student picks a set, uploads a photo of the
     handwritten answer, and /api/check grades it against the answer
     key on the server. The result is practice feedback only — the
     teacher gives the final marks. */
  aicheck(){
    const r = ai.result;
    let res = '';
    if(ai.status==='checking') res = `<div class="empty"><strong>${t('aicheck_checking')}</strong></div>`;
    else if(ai.status==='nophoto') res = `<div class="err"><strong>${t('aicheck_no_photo')}</strong></div>`;
    else if(ai.status==='nokey') res = `<div class="err"><strong>${t('aicheck_err_nokey')}</strong></div>`;
    else if(ai.status==='timeout') res = `<div class="err"><strong>${t('aicheck_err_timeout')}</strong></div>`;
    else if(ai.status==='error') res = `<div class="err"><strong>${t('aicheck_err')}</strong></div>`;
    else if(r){
      if(r.set==='physics-sq'){
        const v = r.verdict==='correct' ? t('aicheck_correct') : r.verdict==='wrong' ? t('aicheck_wrong') : t('aicheck_partial');
        res = `<div class="result"><h1>${t('aicheck_result')}</h1><p class="score"><strong>${num(r.marks)}</strong> / ${num(1)}</p><p>${v} · ${esc(r.feedback||'')}</p></div><div class="actions"><button type="button" class="btn ghost" data-aicheck-reset>${t('aicheck_try')}</button></div>`;
      } else {
        const tot = (r.parts||[]).reduce((s,p)=>s+(+p.marks||0),0);
        const rows = (r.parts||[]).map(p=>`<div class="q"><p><strong>${esc(p.part)}</strong> — ${num(p.marks)} ${t('aicheck_out_of')} ${num(p.out_of)}</p><p class="meta">${esc(p.feedback||'')}</p></div>`).join('');
        res = `<div class="result"><h1>${t('aicheck_result')}</h1><p class="score"><strong>${num(tot)}</strong> / ${num(10)}</p></div><div class="qlist">${rows}</div><div class="actions"><button type="button" class="btn ghost" data-aicheck-reset>${t('aicheck_try')}</button></div>`;
      }
    }
    return `<section class="wrap narrow"><h1>${t('aicheck_h')}</h1><p class="sub">${t('aicheck_sub')}</p>
    <p class="meta">${t('aicheck_note')}</p>
    <label class="mcq-name">${t('aicheck_set')}<select id="aiset"><option value="physics-sq"${ai.set==='physics-sq'?' selected':''}>${t('aicheck_physics')}</option><option value="bangla-cq"${ai.set==='bangla-cq'?' selected':''}>${t('aicheck_bangla')}</option></select></label>
    ${ai.set==='physics-sq'?`<label class="mcq-name">${t('aicheck_q')}<select id="aiq">${AI_PHYSICS_QS.map((qq,i)=>`<option value="${i+1}"${ai.q===i+1?' selected':''}>${num(i+1)}. ${esc(qq)}</option>`).join('')}</select></label>`:''}
    <label class="mcq-name">${t('aicheck_photo')}<input type="file" id="aiphoto" accept="image/*"></label>
    ${ai.photo?`<p><img src="${ai.photo}" alt="" style="max-width:100%;border:1px solid var(--line);border-radius:8px"></p>`:''}
    <div class="actions"><button type="button" class="btn" data-aicheck-check>${t('aicheck_check')}</button></div>
    ${res}</section>`;
  },
  /* MCQ Exam: all questions on one page, top to bottom. Submit once at
     the bottom — marks + correct/wrong review appear right away. */
  mcq(){
    const set=mcqSet();
    if(!set){
      const cards=MCQ_SETS.map(s=>{
        const last=mcqLast(s.id);
        return `<article class="course"><span class="course-n">${num(s.cls)}</span><h3>${esc(s.title)}</h3>
        <p>${esc(s.desc)}</p><p class="meta">${s.questions.length} ${t('mcq_q')} · ${s.questions.length} ${t('mcq_marks')}</p>
        ${last?`<p class="meta">${t('mcq_last')}: ${num(last.score)}/${num(last.total)}</p>`:''}
        <button type="button" class="btn" data-mcq-set="${esc(s.id)}">${t('mcq_start')}</button></article>`;
      }).join('');
      return `<section class="wrap"><h1>${t('mcq_h')}</h1><p class="sub">${t('mcq_sub')}</p>
      <div class="course-grid">${cards}</div></section>`;
    }
    const m=state.mcq, total=set.questions.length;
    if(m.submitted){
      let score=0;
      const review=set.questions.map((qq,i)=>{
        const picked=m.answers[i];
        const ok=picked===qq.answer;
        if(ok) score++;
        const cls2=picked==null?'unans':ok?'ok':'bad';
        const your=picked==null?t('mcq_notanswered'):esc(qq.options[picked]);
        return `<div class="q ${cls2}"><p><strong>${num(i+1)}.</strong> ${esc(qq.q).replace(/\n/g,'<br>')}</p>${qq.diagram==='venn'?VENN:''}

        <p class="meta">${t('mcq_your')}: <strong>${your}</strong></p>
        <p class="meta">${t('mcq_right')}: <strong>${esc(qq.options[qq.answer])}</strong></p>
        ${qq.exp?`<p class="meta">${esc(qq.exp).replace(/\n/g,'<br>')}</p>`:''}</div>`;
      }).join('');
      const pct=Math.round(score/total*100);
      const unans=set.questions.filter((qq,i)=>m.answers[i]==null).length;
      return `<section class="wrap narrow2"><div class="result"><h1>${t('mcq_result')}</h1>
      <p class="score"><strong>${num(score)}</strong> / ${num(total)}</p>
      <p>${num(pct)}% · ${num(score)} ${t('mcq_correct')} · ${num(total-score)} ${t('mcq_wrong')}${unans?` · ${num(unans)} ${t('mcq_notanswered')}`:''}</p>
      ${m.name?`<p class="meta">${esc(m.name)}</p>`:''}
      <div class="proctor-summary"><strong>${t('proctor_summary')}</strong>
      ${m.mode==='practice' ? `<p>${t('proctor_practice_result')}</p>` : m.proctorSummary && m.proctorSummary.alerts.length
        ? `<p>${t('proctor_alerts')}: ${num(m.proctorSummary.alerts.length)} · ${t('proctor_risk')}: ${num(m.proctorSummary.risk)}%</p><ul>${m.proctorSummary.alerts.map(a=>`<li>${esc(a.at)} — ${esc(proctorReasonText(a.key))}</li>`).join('')}</ul>`
        : `<p>${t('proctor_no_alerts')}</p>`}
      ${m.mode==='practice'?'':`<p class="meta">${t('proctor_privacy')}</p>`}</div></div>
      <div class="qlist">${review}</div>
      <div class="actions"><button type="button" class="btn" data-mcq-retry>${t('mcq_retry')}</button>
      <button type="button" class="btn ghost" data-mcq-back>${t('mcq_back')}</button></div></section>`;
    }
    if(m.phase==='exam' && m.mode==='proctored' && !proctor.stream) m.phase='setup';
    if(m.phase==='setup'){
      const unsupported=!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia;
      return `<section class="wrap narrow2"><h1>${esc(set.title)}</h1>
      <p class="sub">${esc(set.desc)} · ${total} ${t('mcq_q')} · ${total} ${t('mcq_marks')}</p>
      <div class="proctor-setup"><h2>${t('proctor_h')}</h2><p>${t('proctor_sub')}</p>
      <p class="meta">${t('proctor_privacy')}</p>
      ${unsupported?`<p class="proctor-error">${t('proctor_unsupported')}</p>`:''}
      ${proctor.status==='error'&&!unsupported?`<p class="proctor-error">${t(proctor.errorKey||'proctor_error')}${proctor.errorDetail?`<br><small>${t('proctor_err_detail')}: ${esc(proctor.errorDetail)}</small>`:''}</p>`:''}
      ${proctor.stream?proctorPanelHtml(true):''}
      <label class="mcq-name">${t('mcq_name')}<input type="text" id="mcqname" value="${esc(m.name)}" placeholder=""></label>
      <p class="meta">${t('proctor_practice_note')}</p>
      <div class="actions"><button type="button" class="btn" data-proctor-start${unsupported||proctor.starting?' disabled':''}>${proctor.starting?t('proctor_starting'):t('proctor_enable')}</button>
      <button type="button" class="btn ghost" data-practice-start${proctor.starting?' disabled':''}>${t('proctor_practice')}</button>
      <button type="button" class="btn ghost" data-mcq-back>${t('mcq_back')}</button></div></div></section>`;
    }
    const answered=Object.keys(m.answers).length;
    const qs=set.questions.map((qq,i)=>`<div class="q"><p><strong>${num(i+1)}.</strong> ${esc(qq.q).replace(/\n/g,'<br>')}</p>${qq.diagram==='venn'?VENN:''}
      <div class="opts">${qq.options.map((o,j)=>`<label><input type="radio" name="mq${i}" value="${j}" data-mcq-q="${i}"${m.answers[i]===j?' checked':''}> ${esc(o)}</label>`).join('')}</div></div>`).join('');
    return `<section class="wrap narrow2"><h1>${esc(set.title)}</h1><p class="sub">${esc(set.desc)} · ${total} ${t('mcq_q')} · ${total} ${t('mcq_marks')}</p>
    ${m.mode==='practice'?`<p class="proctor-mode-note">${t('proctor_mode_practice')}</p>`:proctorPanelHtml(false)}
    <p class="count" id="mcqcount">${t('mcq_answered')}: ${num(answered)} / ${num(total)}</p>
    <div class="qlist">${qs}</div>
    <div class="actions"><button type="button" class="btn" data-mcq-submit>${t('mcq_submit')}</button>
    <button type="button" class="btn ghost" data-mcq-back>${t('mcq_back')}</button></div></section>`;
  },
  /* Contact Us: the real Google Form embedded in the page (same lesson as
     Ask Your Teacher — posts from our own form never land in Google,
     submitting on Google's own form page always does). Messages land in
     the "Contact Us — BEYOND" form's Responses tab. */
  contact(){
    const GF='https://docs.google.com/forms/d/e/1FAIpQLScUcDm0rJ83QPwM5SW0pZ-Ns2pvBhs3nJFg0WTLPosXSarn3g/viewform?embedded=true';
    return `<section class="wrap narrow"><h1>${t('contact_h')}</h1><p class="sub">${t('contact_sub')}</p>
    <iframe class="gform-embed" src="${GF}" width="100%" height="820" frameborder="0" marginheight="0" marginwidth="0">Loading…</iframe></section>`;
  },
  /* SSC 2027 routine: big live countdown on top, then the full
     subject-wise table, then practical exams. */
  routine(){
    const rows=ROUTINE.map(r=>`<tr><td>${r.s.map(([n])=>esc(n)).join('<br>')}</td><td class="c">${r.s.map(([,c])=>num(c)).join('<br>')}</td><td class="c">${fmtDate(r.d)}</td></tr>`).join('');
    return `<section class="wrap"><h1>${t('routine_h')}</h1><p class="sub">${t('routine_sub')}</p>
    <div class="cd" data-cd>${cdInner()}</div>
    <div class="rtable-wrap"><table class="rtable"><thead><tr><th>${t('routine_th_subject')}</th><th>${t('routine_th_code')}</th><th>${t('routine_th_date')}</th></tr></thead><tbody>${rows}</tbody></table></div>
    <h2>${t('routine_practical_h')}</h2><p>${t('routine_practical')}</p>
    <p class="meta">${t('routine_note')}</p></section>`;
  },
  saved(){
    const ids=savedIds();
    const items=state.res.filter(r=>ids.indexOf(r.id)>=0);
    return `<section class="wrap"><h1>${t('saved_h')}</h1><p class="sub">${t('saved_sub')}</p>
    <p class="count">${rc(items.length)}</p>${body(items.length?`<div class="grid">${items.map(card).join('')}</div>`:empty(t('saved_empty_t'),t('saved_empty_m')),3)}</section>`;
  },
  search(){
    const f=state.f.search||(state.f.search={});
    const toks=state.q.toLowerCase().split(/\s+/).filter(Boolean);
    const hay=r=>[r.title,r.kw,r.subject,r.grp,r.chapter,r.chapter&&'chapter '+r.chapter,r.desc,r.cat,r.type,r.cls&&'class '+r.cls].join(' ').toLowerCase();
    const hits=toks.length?state.res.filter(r=>{const h=hay(r);return toks.every(tok=>h.includes(tok));}):[];
    const shown=hits.filter(r=>['cls','subject','chapter','type'].every(k=>!f[k]||String(r[k])===f[k]));
    const hasF=Object.values(f).some(Boolean);
    const wh=toks.length&&!hasF?state.wall.filter(w=>{const h=[w.title,w.content,w.cat].join(' ').toLowerCase();return toks.every(tok=>h.includes(tok));}):[];
    let out;
    if(!toks.length) out=empty(t('search_empty_t'),t('search_empty_m'));
    else if(!shown.length&&!wh.length) out=empty(t('no_results_t'),t('no_results_m'));
    else out=(shown.length?`<div class="grid">${shown.map(card).join('')}</div>`:'')+(wh.length?`<div class="sec"><h2>${t('on_wall')}</h2></div><div class="wall">${wh.map(wallCard).join('')}</div>`:'');
    return `<section class="wrap"><h1>${t('search_h')}</h1>${sform('plain')}${toks.length?bar('search',hits,['cls','subject','chapter','type'],f)+`<p class="count">${rf(shown.length+wh.length,state.q)}</p>`:''}${body(out,3)}</section>`;
  }
};
/* loading / error / setup wrapper */
function body(html,n){
  if(state.status==='loading') return skeleton(n||3);
  if(state.status==='setup') return `<div class="empty"><strong>${t('setup_t')}</strong>${t('setup_m')}</div>`;
  if(state.status==='error') return `<div class="err"><strong>${t('load_err_t')}</strong>${t('load_err_m')} <button class="link" data-retry>${t('retry')}</button>${state.lang==='bn'?'।':'.'}</div>`;
  return html;
}

/* ---------- interactive sliders ----------
   Home class slider + Recently Added slider (arrows, dots, drag, snap),
   subject rails + chip rails (swipeable, active chip scrolls into view).
   Called at the end of every render(), since render() rebuilds the DOM. */
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
function initSliders(){
  /* keep the active chip visible in swipeable chip rails */
  document.querySelectorAll('[data-rail="chips"] .chip.on').forEach(c=>{
    requestAnimationFrame(()=>c.scrollIntoView({behavior:REDUCED?'auto':'smooth',inline:'center',block:'nearest'}));
  });
  document.querySelectorAll('[data-slider]').forEach(w=>{
    const track=w.querySelector('[data-track]'); if(!track) return;
    const prev=w.querySelector('[data-s-prev]'), next=w.querySelector('[data-s-next]'), dotsBox=w.querySelector('[data-s-dots]');
    const items=[...track.children]; if(!items.length) return;
    const dots=[];
    if(dotsBox){
      dotsBox.innerHTML='';
      items.forEach((_,i)=>{
        const b=document.createElement('button');
        b.type='button'; b.className='sdot'; b.setAttribute('aria-label','Slide '+(i+1));
        b.addEventListener('click',()=>goTo(i));
        dotsBox.appendChild(b); dots.push(b);
      });
    }
    let raf=0;
    function centerLeft(i){
      const it=items[Math.max(0,Math.min(items.length-1,i))];
      return Math.max(0, it.offsetLeft - (track.clientWidth - it.offsetWidth)/2);
    }
    function goTo(i){ track.scrollTo({left:centerLeft(i), behavior:REDUCED?'auto':'smooth'}); }
    function active(){
      const mid=track.scrollLeft + track.clientWidth/2;
      let bi=0, bd=Infinity;
      items.forEach((it,i)=>{ const c=it.offsetLeft + it.offsetWidth/2, d=Math.abs(c-mid); if(d<bd){ bd=d; bi=i; } });
      return bi;
    }
    function update(){
      raf=0;
      const i=active(), max=track.scrollWidth - track.clientWidth;
      dots.forEach((d,j)=>d.classList.toggle('on', j===i));
      items.forEach((it,j)=>it.classList.toggle('snap-on', j===i));
      if(prev) prev.disabled = track.scrollLeft <= 4;
      if(next) next.disabled = track.scrollLeft >= max - 4;
    }
    function onScroll(){ if(!raf) raf=requestAnimationFrame(update); }
    track.addEventListener('scroll', onScroll, {passive:true});
    if(prev) prev.addEventListener('click', ()=>goTo(active()-1));
    if(next) next.addEventListener('click', ()=>goTo(active()+1));
    /* keyboard: left/right arrows move the slider when it has focus */
    track.tabIndex=0;
    track.addEventListener('keydown', e=>{
      if(e.key==='ArrowLeft'){ e.preventDefault(); goTo(active()-1); }
      if(e.key==='ArrowRight'){ e.preventDefault(); goTo(active()+1); }
    });
    /* mouse drag (touch uses native swipe): a drag scrolls, and never opens a card link */
    let drag=null, moved=false;
    track.addEventListener('pointerdown', e=>{
      if(e.pointerType!=='mouse' || e.button!==0) return;
      drag={x:e.clientX, left:track.scrollLeft}; moved=false;
      track.classList.add('dragging');
    });
    track.addEventListener('pointermove', e=>{
      if(!drag) return;
      const dx=e.clientX - drag.x;
      if(Math.abs(dx)>6) moved=true;
      track.scrollLeft = drag.left - dx;
    });
    function endDrag(){ if(!drag) return; drag=null; track.classList.remove('dragging'); setTimeout(()=>{ moved=false; }, 400); }
    track.addEventListener('pointerup', endDrag);
    track.addEventListener('pointercancel', endDrag);
    track.addEventListener('click', e=>{ if(moved){ e.preventDefault(); e.stopPropagation(); moved=false; } }, true);
    update();
  });
}
/* whole course card is tappable (its inner button still works on its own) */
document.addEventListener('click', e=>{
  const h=e.target.closest('[data-href]');
  if(!h || e.target.closest('a,button')) return;
  location.hash=h.dataset.href.slice(1);
});

/* ---------- router ---------- */
function render(){
  const h=(location.hash||'#home').slice(1);
  const name=V[h]?h:/^class(8|9|10)$/.test(h)?h:'home';
  const labels=Object.fromEntries(NAV.map(([k,key])=>[k,t(key)]));
  let html;
  if(name==='home') html=V.home();
  else if(name==='ask') html=V.ask();
  else if(name==='submit') html=V.submit();
  else if(name==='aicheck') html=V.aicheck();
  else if(name==='mcq') html=V.mcq();
  else if(name==='contact') html=V.contact();
  else if(state.status!=='ok') html=`<section class="wrap"><h1>${esc(labels[name]||t('nav_search'))}</h1>${body('',3)}</section>`;
  else if(name.startsWith('class')) html=V.classView(name.slice(5));
  else html=V[name]();
  const app=$('#app');
  app.className=name==='wall'?'wallpg':'';
  app.innerHTML=html;
  document.title=(labels[name]&&name!=='home'?labels[name]+' – ':'')+'BEYOND – Learn. Think. Grow.';
  document.documentElement.lang=state.lang==='bn'?'bn':'en';
  $('#menu').innerHTML=NAV.map(([k,key])=>{
    let s=`<a href="#${k}"${k===name?' class="on" aria-current="page"':''}>${t(key)}</a>`;
    /* Chapter links under Class 9 / Class 10, so students can jump straight
       to a chapter from the menu (mobile). "All" is not a chapter. */
    if(k==='class8'||k==='class9'||k==='class10'){
      const n=k.slice(5);
      const skip=c=>['all','n/a','na','-'].includes(String(c).toLowerCase());
      const chs=uniq(state.res.filter(r=>r.cls===n),'chapter').filter(c=>c&&!skip(c));
      s+=chs.map(c=>`<a class="sub" href="#${k}" data-chapter="${k}" data-ch="${esc(c)}">${esc(c)}</a>`).join('');
    }
    return s;
  }).join('');
  $('#bnav').innerHTML=BNAV.map(([k,key])=>`<a href="#${k}"${k===name?' class="on" aria-current="page"':''}>${t(key)}</a>`).join('');
  const tn=$('#topnav'); if(tn) tn.innerHTML=TILES.map(([,k,h])=>`<a href="${h}">${t(k)}</a>`).join('');
  const lb=$('#langbtn'); if(lb) lb.textContent=state.lang==='bn'?'EN':'বাংলা';
  const ft=$('#foot'); if(ft) ft.textContent=t('footer');
  setMenu(false);
  /* Fill the countdown immediately on every render, so it never
     sits on "–" dashes for a second after navigating. */
  tickCd();
  initSliders();
  if(name!=='mcq' && proctor.stream){
    if(state.mcq.phase==='exam' && state.mcq.mode==='proctored' && !state.mcq.submitted) state.mcq.phase='setup';
    proctorStop();
  }
  proctorAttach();
}
let lastView='';
function onHash(){ render(); const v=(location.hash||'#home'); if(v!==lastView){ if(v==='#courses'||v==='#notice'){ const el=document.querySelector(v); if(el) el.scrollIntoView(); else window.scrollTo(0,0); } else window.scrollTo(0,0); lastView=v; } }

/* ---------- events ---------- */
function setMenu(o){ document.body.classList.toggle('open',o); $('#burger').setAttribute('aria-expanded',o); $('#burger').setAttribute('aria-label',o?'Close menu':'Open menu'); }
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-go],[data-chip],[data-wcat],[data-clear],[data-retry],[data-q],[data-save],[data-chapter],[data-mcq-set],[data-mcq-submit],[data-mcq-retry],[data-mcq-back],[data-proctor-start],[data-practice-start],[data-proctor-recalibrate],[data-aicheck-check],[data-aicheck-reset],#burger,#scrim,#menu a,#langbtn');
  if(!el) return;
  if(el.dataset.aicheckCheck!==undefined){ runAiCheck(); return; }
  if(el.dataset.aicheckReset!==undefined){ ai.result=null; ai.status=''; return render(); }
  if(el.dataset.proctorStart!==undefined){ const nameEl=document.getElementById('mcqname'); state.mcq.name=nameEl?nameEl.value.trim():state.mcq.name; state.mcq.mode='proctored'; proctorStart(); return; }
  if(el.dataset.practiceStart!==undefined){ const nameEl=document.getElementById('mcqname'); state.mcq.name=nameEl?nameEl.value.trim():state.mcq.name; proctorStop(); proctorReset(); state.mcq.mode='practice'; state.mcq.phase='exam'; render(); window.scrollTo(0,0); return; }
  if(el.dataset.proctorRecalibrate!==undefined){ proctorRecalibrate(); return; }
  if(el.dataset.mcqSet!==undefined){ proctorStop(); proctorReset(); state.mcq={setId:el.dataset.mcqSet,answers:{},submitted:false,name:'',phase:'setup',mode:null,proctorSummary:null}; if(location.hash==='#mcq') render(); else location.hash='mcq'; return; }
  if(el.dataset.mcqBack!==undefined){ proctorStop(); proctorReset(); state.mcq={setId:null,answers:{},submitted:false,name:'',phase:'sets',mode:null,proctorSummary:null}; return render(); }
  if(el.dataset.mcqRetry!==undefined){ const id=state.mcq.setId; proctorStop(); proctorReset(); state.mcq={setId:id,answers:{},submitted:false,name:state.mcq.name,phase:'setup',mode:null,proctorSummary:null}; return render(); }
  if(el.dataset.mcqSubmit!==undefined){
    const set=mcqSet(); if(!set) return;
    const nameEl=document.getElementById('mcqname'); state.mcq.name=nameEl?nameEl.value.trim():'';
    /* Submit always works — unanswered questions count as wrong.
       (A confirm() dialog used to block this and failed silently
       when the dialog was not answered, so students saw nothing.) */
    let score=0; set.questions.forEach((qq,i)=>{ if(state.mcq.answers[i]===qq.answer) score++; });
    mcqSaveLast(set.id,score,set.questions.length);
    state.mcq.proctorSummary=proctorSummary();
    proctorStop();
    state.mcq.submitted=true; state.mcq.phase='result'; render(); window.scrollTo(0,0); return;
  }
  if(el.id==='burger') return setMenu(!document.body.classList.contains('open'));
  if(el.id==='langbtn'){ state.lang=state.lang==='bn'?'en':'bn'; store.set('beyond-lang',state.lang); return render(); }
  if(el.dataset.chapter!==undefined){
    const v=el.dataset.chapter, f=state.f[v]=state.f[v]||{};
    f.chapter=el.dataset.ch; f.subject=''; f.type='';
    setMenu(false);
    if(location.hash==='#'+v) render(); else location.hash=v;
    return;
  }
  if(el.id==='scrim'||el.closest('#menu')) return setMenu(false);
  if(el.hasAttribute('data-retry')) return load();
  if(el.dataset.q!==undefined){ state.q=el.dataset.q; state.f.search={}; if(location.hash==='#search') render(); else location.hash='search'; return; }
  if(el.dataset.save!==undefined){ toggleSave(el.dataset.save); return; }
  if(el.dataset.go){ (state.f[el.dataset.go]=state.f[el.dataset.go]||{}).subject=el.dataset.sub||''; state.f[el.dataset.go].chapter=''; state.f[el.dataset.go].type=''; if(location.hash==='#'+el.dataset.go) render(); else location.hash=el.dataset.go; return; }
  if(el.dataset.chip!==undefined){ const f=state.f[el.dataset.chip]=state.f[el.dataset.chip]||{}; f.subject=el.dataset.sub; f.chapter=''; return render(); }
  if(el.dataset.wcat!==undefined){ (state.f.wall=state.f.wall||{}).cat=el.dataset.wcat; return render(); }
  if(el.dataset.clear){ const f=state.f[el.dataset.clear]=state.f[el.dataset.clear]||{}; ['cls','chapter','type'].forEach(k=>f[k]=''); if(el.dataset.clear!=='class8'&&el.dataset.clear!=='class9'&&el.dataset.clear!=='class10') f.subject=''; return render(); }
});
document.addEventListener('change',e=>{
  if(e.target.id==='aiset'){ ai.set=e.target.value; ai.q=1; ai.result=null; ai.status=''; return render(); }
  if(e.target.id==='aiq'){ ai.q=+e.target.value; return; }
  if(e.target.id==='aiphoto'){ const f=e.target.files&&e.target.files[0]; if(f) aiDownscale(f,url=>{ ai.photo=url; ai.result=null; ai.status=''; render(); }); return; }
  const mq=e.target.closest('input[data-mcq-q]');
  if(mq){ state.mcq.answers[+mq.dataset.mcqQ]=+mq.value; const set=mcqSet(); const c=document.getElementById('mcqcount'); if(set&&c) c.textContent=t('mcq_answered')+': '+num(Object.keys(state.mcq.answers).length)+' / '+num(set.questions.length); return; }
  const s=e.target.closest('select[data-k]');
  if(s){ (state.f[s.dataset.v]=state.f[s.dataset.v]||{})[s.dataset.k]=s.value; return render(); }
  const so=e.target.closest('select[data-sort]');
  if(so){ (state.f[so.dataset.v]=state.f[so.dataset.v]||{})[so.dataset.sort]=so.value; return render(); }
});
document.addEventListener('submit',e=>{
  if(!e.target.classList.contains('sform')) return;
  e.preventDefault(); state.q=new FormData(e.target).get('q').trim(); state.f.search={};
  if(location.hash==='#search') render(); else location.hash='search';
});
document.addEventListener('keydown',e=>{ if(e.key==='Escape') setMenu(false); });
window.addEventListener('hashchange',onHash);
onHash(); load();
setInterval(tickCd,1000); tickCd();
