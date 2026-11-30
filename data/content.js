/* Nhaka Scholars - site content */
var FOUNDERS = [
 {name:"Malvin Manyanganya",cls:"2015",job:"R&D Chemist",field:"Analytical chemistry - research, development and validation in industry",deg:"BSc (Hons) Chemistry · MSc Analytical Chemistry"},
 {name:"Anesu Netty Chipazi",cls:"2016",job:"Pharmacist",field:"Pharmacy and public health - practising with the Ministry of Health and Child Care",deg:"Bachelor's degree in Pharmacy"},
 {name:"Luckson Chigarire",cls:"2018",job:"Actuary",field:"Mathematics, Actuarial Science, Machine Learning Engineering",deg:"BSc Mathematics and BSc Finance (Actuarial Science concentration)"},
 {name:"Panashe Machinge",cls:"2019",job:"Civil Engineer",field:"Civil engineering",deg:"BTech Civil Engineering"}
];

/* Opportunities (used until OPPORTUNITIES_CSV is connected). status: Verified | Expected | Checking. stages separated by ; tags: e.g. Girls */
var OPPS = [
 {name:"Türkiye Burslari (Türkiye Scholarships)",type:"Government scholarship",country:"Turkey",provider:"Government of Türkiye (YTB)",stages:"Upper Six & leavers",fields:"All fields incl. medicine, engineering",funding:"Full scholarship - confirm current coverage on the official site",eligibility:"Confirm on official site - results, age and nationality rules",opens:"2027-01-10",closes:"2027-02-20",status:"Expected",link:"https://www.turkiyeburslari.gov.tr",notes:"Last cycle ran 10 Jan - 20 Feb. Short window: have your documents ready before it opens.",tags:""},
 {name:"ICCR - India-Africa Maitri Scholarship",type:"Government scholarship",country:"India",provider:"Indian Council for Cultural Relations",stages:"Upper Six & leavers",fields:"Engineering, pharmacy, sciences, commerce and more",funding:"Confirm current coverage on the A2A portal",eligibility:"Apply only on the A2A portal; choose up to 5 universities",opens:"",closes:"",status:"Expected",link:"https://a2ascholarships.iccr.gov.in",notes:"The 2026-27 portal opened 27 Feb and closed 15 Apr 2026. Expect a similar Feb-Apr window - dates not yet announced. Panashe and Anesu walked this route.",tags:""},
 {name:"CAMFED - support for girls",type:"Secondary school support",country:"Zimbabwe",provider:"CAMFED Zimbabwe",stages:"Form 3-4;Lower Six",fields:"All",funding:"Support can include school or exam fees, uniforms, books, menstrual supplies and boarding fees",eligibility:"Girls (and some other vulnerable learners) in partner districts, chosen by community committees",opens:"",closes:"",status:"Verified",link:"https://camfed.org/what-we-do/where-we-operate/zimbabwe/",notes:"There is no online application. Ask your school head whether CAMFED works in your district.",tags:"Girls"},
 {name:"Chinese Government Scholarship (CSC)",type:"Government scholarship",country:"China",provider:"China Scholarship Council",stages:"Upper Six & leavers",fields:"Medicine, engineering and more",funding:"Checking",eligibility:"Checking",opens:"",closes:"",status:"Checking",link:"https://www.campuschina.org",notes:"",tags:""},
 {name:"MEXT Japan - Undergraduate",type:"Government scholarship",country:"Japan",provider:"Government of Japan",stages:"Upper Six & leavers;Lower Six",fields:"Sciences, engineering, social sciences",funding:"Checking",eligibility:"Checking - applications usually go through the Embassy of Japan",opens:"",closes:"",status:"Checking",link:"https://www.studyinjapan.go.jp/en/",notes:"Usually an April-May window. Checking this cycle.",tags:""},
 {name:"Zimbabwe universities (UZ, NUST and others)",type:"University route",country:"Zimbabwe",provider:"Zimbabwean universities",stages:"Upper Six & leavers;Lower Six",fields:"All",funding:"Local fees - check each university for bursaries",eligibility:"A-Level points and subject combinations per programme",opens:"",closes:"",status:"Checking",link:"https://www.uz.ac.zw",notes:"The home route. Know your target programme's points by Lower Six.",tags:""},
 {name:"Colleges: teachers', nursing, agricultural and polytechnics",type:"College route",country:"Zimbabwe",provider:"Zimbabwean colleges",stages:"Form 3-4;Upper Six & leavers",fields:"Teaching, nursing, agriculture, engineering trades and more",funding:"Usually lower fees than university",eligibility:"Teachers' colleges ask for at least 5 O-Level passes at C or better; others vary",opens:"",closes:"",status:"Checking",link:"",notes:"Diplomas are real careers - and many lead on to degrees later.",tags:""},
 {name:"USAP Community School (A-Level)",type:"School + university pathway",country:"Zimbabwe",provider:"Education Matters / USAP",stages:"Form 3-4",fields:"All",funding:"Need-based, non-fee-paying A-Level school",eligibility:"Academic excellence, leadership, service, economic need",opens:"2027-07-01",closes:"",status:"Expected",link:"https://www.edmattersafrica.org/usap/apply",notes:"For Form 4s finishing O-Levels. Applications for the January 2028 intake are expected to open in July 2027.",tags:""},
 {name:"Mastercard Foundation Scholars Program",type:"Scholarship",country:"Multiple",provider:"Mastercard Foundation partner universities",stages:"Upper Six & leavers;Lower Six",fields:"All",funding:"Varies by partner university",eligibility:"Checking which partners take Zimbabwean school leavers this cycle",opens:"",closes:"",status:"Checking",link:"https://mastercardfdn.org/",notes:"",tags:""},
 {name:"US universities that meet full financial need",type:"University route",country:"United States",provider:"US colleges",stages:"Lower Six;Upper Six & leavers",fields:"All",funding:"Full need met at a small set of colleges - very competitive",eligibility:"Top results, essays, activities; some need SAT/ACT",opens:"",closes:"",status:"Checking",link:"https://educationusa.state.gov",notes:"EducationUSA Zimbabwe gives free advising. Luckson walked this route.",tags:""},
 {name:"Makomborero",type:"Scholarship",country:"Zimbabwe",provider:"Makomborero Zimbabwe",stages:"Form 3-4;Lower Six",fields:"All",funding:"Checking current model",eligibility:"Checking",opens:"",closes:"",status:"Checking",link:"",notes:"",tags:""},
 {name:"Canadian undergraduate scholarships",type:"Scholarship",country:"Canada",provider:"Canadian universities",stages:"Lower Six;Upper Six & leavers",fields:"All",funding:"Most are partial or entrance awards, not full rides",eligibility:"Checking per university",opens:"",closes:"",status:"Checking",link:"",notes:"",tags:""},
 {name:"HALI Access Network",type:"Programme support",country:"Zimbabwe",provider:"HALI Access Network",stages:"Lower Six;Upper Six & leavers",fields:"All",funding:"Access support for high-achieving, low-income students",eligibility:"Checking fair dates",opens:"",closes:"",status:"Checking",link:"https://haliaccess.org",notes:"",tags:""},
 {name:"UK undergraduate funding",type:"Scholarship",country:"United Kingdom",provider:"UK universities and trusts",stages:"Lower Six",fields:"All",funding:"Scarce for international students - checking Zimbabwe-specific routes",eligibility:"Checking",opens:"",closes:"",status:"Checking",link:"",notes:"",tags:""},
 {name:"Zimbabwe Mathematical Olympiad",type:"Competition",country:"Zimbabwe",provider:"Zimbabwe Mathematical Olympiad",stages:"Form 3-4;Lower Six",fields:"Mathematics",funding:"Competition - builds your record",eligibility:"Checking registration window and year groups",opens:"",closes:"",status:"Checking",link:"",notes:"Enter whoever is ready - competitions strengthen every application.",tags:""},
 {name:"Science fairs and national STEM competitions",type:"Competition",country:"Zimbabwe",provider:"Zimbabwe STEM competitions",stages:"Form 3-4;Lower Six",fields:"Sciences",funding:"Competition",eligibility:"Checking per competition",opens:"",closes:"",status:"Checking",link:"",notes:"",tags:""}
];

/* The Whole Ladder */
var LADDER = [
 {t:"Early Childhood Development (ECD A and B)",age:"Ages 3-5 · 2 years",d:"Learning through play. ECD B prepares children for Grade 1.",next:"Primary school",opp:""},
 {t:"Primary school (Grades 1-7)",age:"Ages 6-13 · 7 years",d:"Reading, writing, maths and more. Ends with the Grade 7 national exam (ZIMSEC).",next:"Form 1",opp:""},
 {t:"Lower secondary (Forms 1-4)",age:"About ages 13-17 · 4 years",d:"A broad set of subjects. Ends with O-Level exams (ZIMSEC). Your O-Level slip follows you to every application.",next:"A-Level, college, or work",opp:"Form 3-4"},
 {t:"Upper secondary (Forms 5-6, A-Level)",age:"About ages 17-19 · 2 years",d:"Three or more subjects in a chosen pathway (Sciences, Commercials, Arts). A-Level points decide university entry.",next:"University, college, or scholarship abroad",opp:"Lower Six"},
 {t:"Certificates and diplomas",age:"After O- or A-Level · 1-3 years",d:"Practical qualifications at polytechnics and teachers', nursing and agricultural colleges. Real careers - and many lead on to degrees later.",next:"Work, or top up to a degree",opp:"Upper Six & leavers"},
 {t:"Bachelor's degree (BSc, BA, BTech, BCom...)",age:"3-5 years · often 4 in Zimbabwe",d:"Your first university degree. An 'honours' degree usually includes extra depth or research. Medicine, pharmacy and engineering are longer.",next:"Work, professional exams, or a master's",opp:"Upper Six & leavers"},
 {t:"Master's degree (MSc, MA, MBA, MPH...)",age:"1-2 years",d:"Advanced study in one field. Many fully funded master's scholarships exist (e.g. Chevening, Commonwealth, DAAD, Mastercard).",next:"Senior roles, or a doctorate",opp:""},
 {t:"Doctorate (PhD)",age:"3-5+ years",d:"Original research that adds new knowledge to the world. PhD students are often paid a stipend to study. You become 'Dr'.",next:"Research, lecturing, senior expert roles",opp:""},
 {t:"Postdoctoral research and professorship",age:"Ongoing",d:"Researchers lead labs, teach at universities, and train the next generation.",next:"",opp:""}
];

var STAGES = {
 f3:{t:"Building the base",d:"Form 3 and Form 4 - every door is still open. Keep it that way.",m:[["Aim for strong O-Levels","Your O-Level slip follows you to every application. Use past papers from Form 3, not just in Form 4."],["Choose your A-Level stream as a route","Read 'A-Level choices are route choices' in Materials, and explore Career Pathways before you decide."],["Start one reading habit","One book a month. Reading feeds your future essays and interviews."],["Enter one competition","The Zimbabwe Mathematical Olympiad or a science fair. Form 4s: note USAP Community School and the colleges route."]]},
 l6:{t:"Choosing the routes",d:"Lower Six is the build year. What you do now decides what is possible in Upper Six.",m:[["Know your grade targets","For each dream route, find the A-Level points and subjects it requires."],["Shortlist 2-3 routes","Pick from Opportunities and put every deadline on your own calendar."],["Write your first personal statement","While there is time to rewrite. See the guide in Materials."],["Build your documents folder","Passport, certified copies, reference letters - start now, not in Upper Six."]]},
 u6:{t:"Application season",d:"Points in hand (or on the way). Now it is deadlines, documents and parallel applications.",m:[["Run two lanes at once","Lane 1: a Zimbabwe university or college as your base. Lane 2: scholarships that accept A-Level results. Never only one."],["Check gates against your results","When results come out, check each route's requirements with a mentor."],["Watch the early windows","Türkiye usually opens in January and ICCR India around February-April. Check Opportunities."],["Submit early","Finish your statement, references and scans a week before every deadline."]]},
 tp:{t:"Backing a student",d:"For teachers, parents and guardians.",m:[["Know what Nhaka is","A free programme by Chireya alumni: information and mentorship. It never costs a family anything."],["Help with documents","Birth certificates, IDs and passports take time. Starting early is the biggest gift a family can give."],["Write the reference","Teachers: a specific, honest reference letter can decide a scholarship."],["Read For School Officials","Guides for teachers and parents are on that page."]]}
};

var COSTS = {
 items:[
  ["Birth certificate and national ID","Needed for everything else. Make sure names match exactly on every document."],
  ["Passport","Needed for any route abroad. It can take a long time - start early. Check current fees with the Registrar General's office."],
  ["Certified copies of results","Universities want certified copies, not originals. Budget for several sets."],
  ["English test","Some universities ask for IELTS, TOEFL or the Duolingo English Test. Many accept a letter instead if you studied in English - ask first."],
  ["Application fees","Some universities charge to apply. Many have none - check before you pay."],
  ["Medicals and police clearance","Often needed for a study visa."],
  ["Visa fees","Each country charges its own fee."],
  ["Flights and settling in","Some government scholarships pay flights; many do not. Plan for the first month's costs."]],
 waivers:[
  ["Common App fee waiver","International students may qualify for a need-based fee waiver, but each US college decides whether to accept it."],
  ["Colleges with no application fee","Hundreds of US colleges charge international students no application fee - search on commonapp.org/explore."],
  ["Duolingo English Test Access Program","Free test vouchers for students facing financial barriers. Students cannot apply directly - waivers come through universities and partner organisations, so ask the university."],
  ["EducationUSA Opportunity Funds","Help for high-achieving, low-income Zimbabwean students with the costs of applying to US universities. Ask EducationUSA Zimbabwe."],
  ["Test-optional universities","Many US colleges no longer require the SAT or ACT. Check each one before paying for a test."]]
};

var GIRLS = [
 ["Your education is worth fighting for","Girls in Zimbabwe often carry extra household work, face pressure to marry early, and struggle with costs like sanitary pads. None of this means you should stop."],
 ["Early marriage is not your only path","Child marriage is illegal in Zimbabwe. If you or a friend is being pressured to marry, tell a trusted teacher or call Childline on 116 - free from any network, 24 hours."],
 ["Support exists","CAMFED supports girls in many rural districts with school fees, uniforms, books and sanitary products. Ask your school head whether it works in your district."],
 ["See it to be it","Two of Nhaka's nearest stories are women in science and health. Career Pathways shows every career is open to you."],
 ["Ask for what you need","If you are missing school for a reason you can fix - pads, transport, chores - tell a teacher you trust. Schools can often help quietly."]
];

var WELLBEING = [
 ["Rejection is normal","Every founder was rejected more than once. Top scholarships accept a small share of applicants - a 'no' is about numbers, not your worth."],
 ["Apply widely","The answer to rejection is more good applications, not fewer. That is why we always run two lanes."],
 ["Family pressure","Families want the best for you, but may not know every route. Show them this website - especially For School Officials, which has a section for parents."],
 ["Look after your mind","Sleep, food, friends and movement matter for exams too. Talk to someone when you feel low."],
 ["If you need help now","Childline Zimbabwe: call 116, free from any network, 24 hours a day, in English, Shona or Ndebele. You can also talk to a teacher you trust."]
];

var GUIDES = [
 {t:"Your documents folder",s:"Start now - every route asks for the same papers",h:"<p>Most applications fail on paperwork, not grades. Build one folder (paper and phone photos) before any window opens.</p><ul><li><b>Birth certificate and national ID.</b> Names spelled the same on every document.</li><li><b>Passport.</b> International routes need one, and it takes time.</li><li><b>O-Level results slip</b>, then A-Level. Keep certified copies; never send the original.</li><li><b>School reports</b> from Form 3 onwards.</li><li><b>Two reference letters</b> - ask teachers early, with a short note about your goals.</li><li><b>Certificates</b> for prizes, olympiads, leadership and service.</li><li><b>Clear photos and scans</b>, named properly (e.g. Surname_OLevel_Results.pdf).</li></ul>"},
 {t:"How to read a scholarship call",s:"Gates, coverage, deadline - in that order",h:"<ol><li><b>Gates:</b> who may apply - nationality, age, results, year of finishing school, subjects. Fail a gate, move on.</li><li><b>Coverage:</b> what is paid - tuition, accommodation, flights, allowance, insurance. Write down what is <i>not</i> covered.</li><li><b>Deadline and time zone:</b> set your own deadline a week earlier. Portals crash on the last day.</li><li><b>Documents:</b> tick each one off against your folder.</li><li><b>Source:</b> is this the official website? If it came from a forward, find the official page yourself.</li></ol>"},
 {t:"A-Level choices are route choices",s:"For Form 4s choosing a stream",h:"<p>Your A-Level combination decides which doors your points can open.</p><ul><li><b>Medicine, pharmacy, nursing:</b> usually Biology and Chemistry; many also want Maths or Physics.</li><li><b>Engineering:</b> usually Maths and Physics; Chemistry often helps.</li><li><b>Actuarial science, economics, accounting:</b> Maths is key - pair it with Economics, Accounting or Statistics.</li><li>Check exact requirements on the university's own website.</li><li>Explore Career Pathways - you can filter careers by the subjects you take.</li></ul>"},
 {t:"Your personal statement - first draft",s:"Write it in Lower Six, while there is time to rewrite",h:"<ol><li><b>Start with a real moment</b> that made you choose this path.</li><li><b>Show, then explain:</b> what you did about it and what you learned.</li><li><b>Connect to the course:</b> why this subject, and what you will do with it.</li><li><b>Be specific and honest.</b> Coming from Gokwe is your context, not a weakness.</li><li><b>Get feedback and rewrite.</b> Good statements take 4-6 drafts.</li></ol><p class='dim small'>Write it yourself. Statements copied from the internet or written by AI tools are easy to spot and can get you rejected.</p>"},
 {t:"Study systems for O and A Levels",s:"What an A actually takes",h:"<ul><li><b>Past papers are the textbook.</b> Do them timed, mark them, and keep a list of every mistake.</li><li><b>Little and often:</b> 45 focused minutes, a short break, repeat. Study groups of 3-4 work well.</li><li><b>Teach it back:</b> if you can explain it to a friend, you know it.</li><li><b>Plan backwards</b> from the exam date - every topic gets two revision rounds.</li><li><b>Learn offline:</b> Kolibri and Kiwix in Nhaka Academy work without data.</li></ul>"},
 {t:"Spotting scams",s:"Protect yourself and your family",h:"<ul><li>Government scholarships do not charge agents' fees.</li><li>Be careful with anyone who 'guarantees' a place or a visa.</li><li>Never send money, your passport or ID to a stranger online.</li><li>Check the web address - official sites often end in .gov.xx, .go.xx or .ac.xx.</li><li>If anyone asks for money in Nhaka's name, it is not us. Email info@nhakascholars.org.</li></ul>"}
];

var GLOSSARY = [
 ["A2A portal","India's official online system for ICCR scholarship applications."],
 ["Academic transcript","An official record of every subject and grade you have taken."],
 ["A-Level points","A score calculated from your A-Level grades, used for university entry in Zimbabwe."],
 ["Bachelor's degree","Your first university degree, usually 3-5 years."],
 ["Bursary","Money towards study costs; usually smaller than a full scholarship."],
 ["Certified copy","A photocopy stamped and signed by an authorised official to confirm it matches the original."],
 ["CGPA / GPA","Grade point average - a number summarising university grades."],
 ["Common App","An online system for applying to many US colleges with one application."],
 ["Conditional offer","An offer of a place that depends on you meeting certain results."],
 ["Deadline","The last date to submit. Many portals close at a specific time and time zone."],
 ["Diploma","A practical qualification, often 1-3 years, from a college or polytechnic."],
 ["Doctorate (PhD)","The highest university degree, earned through original research."],
 ["Eligibility","The rules about who may apply."],
 ["Fee waiver","Permission to skip paying a fee, such as an application or test fee."],
 ["Financial aid","Money from a university to help pay for study, based on need or merit."],
 ["Full scholarship","Covers tuition and usually living costs; check exactly what is included."],
 ["Honours degree","A bachelor's degree with extra depth or research."],
 ["IELTS / TOEFL / DET","English language tests some universities require."],
 ["Internship","Short-term work experience, often during or after study."],
 ["Master's degree","Advanced study after a bachelor's, usually 1-2 years."],
 ["Need-based","Awarded according to your family's financial need."],
 ["Merit-based","Awarded for achievement, such as grades or talent."],
 ["Personal statement","An essay about who you are and why you want to study a subject."],
 ["Portal","A website where you create an account and submit an application."],
 ["Recommendation / reference letter","A letter from a teacher describing your abilities and character."],
 ["Stipend","A regular allowance for living costs."],
 ["Study visa","Permission from a country to live there as a student."],
 ["Tuition","The fee a university charges for teaching."],
 ["Undergraduate","A student studying for a first degree."],
 ["ZIMSEC","Zimbabwe School Examinations Council - runs Grade 7, O-Level and A-Level exams."]
];

/* For School Officials */
var OFFICIALS = [
 {id:"safeguarding",t:"Safeguarding statement",h:"<p>Nhaka Scholars works with children. These are our commitments:</p><ul><li><b>Through schools.</b> Students join through their school and teachers, by appointment. Teachers know about every session.</li><li><b>No private one-to-one messaging with students.</b> Mentors communicate in group settings or with a teacher or guardian included.</li><li><b>No student details in public.</b> We never publish students' names, photos, results or stories online.</li><li><b>Never any money.</b> We never charge students or families, and never ask for gifts or favours.</li><li><b>Minimal data.</b> We keep only what we need, and do not record students' phone numbers in shared documents.</li><li><b>Raising a concern.</b> Email info@nhakascholars.org or speak to the school head. If a child is in danger, call Childline on 116 (free, 24 hours) or the police.</li></ul>"},
 {id:"how",t:"How Nhaka works with schools",h:"<ol><li>The school agrees to take part and names a contact teacher.</li><li>Students are introduced through the contact teacher - on paper if they have no phone.</li><li>Founders hold monthly 60-90 minute sessions by year group, plus one story session a term.</li><li>Mentors help each student shortlist routes and prepare applications.</li></ol><p>Want Nhaka at your school? Email info@nhakascholars.org.</p>"},
 {id:"reference",t:"Writing a strong reference letter",h:"<ul><li><b>Be specific.</b> 'She topped Chemistry in a class of 45 and tutors three classmates' beats 'she is hardworking'.</li><li><b>Give context.</b> Explain the school: rural, limited labs, long walks, shared textbooks. Achievements mean more in context.</li><li><b>Show character with one story.</b> One real example of leadership or resilience is worth a page of adjectives.</li><li><b>Compare honestly.</b> 'Among the top 3 students I have taught in 10 years' is powerful - if true.</li><li><b>Use school letterhead,</b> sign, date, and include your title and contact email.</li><li><b>Keep a copy.</b> You may be asked again for other applications.</li></ul>"},
 {id:"support",t:"How to support students",h:"<ul><li>Talk about careers early - Form 3 is not too soon. Use Career Pathways in class.</li><li>Start documents early: birth certificates, IDs and passports take months.</li><li>Run a past-paper club - free and effective.</li><li>Share opportunities from this site with the whole class (each card has a Share button).</li><li>Watch for students at risk of dropping out - fees, pregnancy, early marriage, chores - and connect them to help.</li><li>Print the Paper Pack for students without phones.</li></ul>"},
 {id:"parents",t:"For parents and guardians",h:"<ul><li><b>What is Nhaka?</b> A free programme run by four alumni of Chireya Secondary School. We give information and mentorship. We never ask you for money.</li><li><b>Is studying abroad safe?</b> Government scholarships are official programmes with support for students. Always check the official website, and never pay an agent who promises a place.</li><li><b>Why does my child need a passport now?</b> Applications often need one, and it can take a long time to get.</li><li><b>What if my child doesn't get a scholarship?</b> There are many good routes: Zimbabwean universities, colleges and diplomas. See The Whole Ladder on Start Here.</li><li><b>How can I help?</b> Keep documents safe, give time for study, and talk with your child's teacher.</li></ul>"},
 {id:"develop",t:"Teacher career development",links:[["Coursera","Courses from top universities; many can be audited free.","https://www.coursera.org"],["edX","Free university courses, including teaching and education.","https://www.edx.org"],["Commonwealth of Learning","Open resources for teachers in Commonwealth countries.","https://www.col.org"],["Khan Academy for teachers","Free lessons and tools to use in class.","https://www.khanacademy.org/khan-for-educators"]]},
 {id:"tech",t:"Keeping up with technology",links:[["Google Applied Digital Skills","Free lessons on documents, spreadsheets and more.","https://applieddigitalskills.withgoogle.com"],["Microsoft Learn","Free training on Microsoft tools.","https://learn.microsoft.com/training/"],["Elements of AI","Understand AI without any coding.","https://www.elementsofai.com"],["Kolibri","Set up offline lessons on one school computer.","https://learningequality.org/kolibri/"],["Kiwix","Put Wikipedia on a school computer, offline.","https://kiwix.org"]]}
];

/* Month notes for the 'This month' banner (0 = January) */
var MONTH_NOTES = [
 "New school year: set three goals for this term.",
 "Upper Six leavers: results are in - check every route's gates with a mentor.",
 "Lower Six: shortlist 2-3 routes and put deadlines on your calendar.",
 "Lower Six: start your first personal statement draft.",
 "Mid-year: is your documents folder complete?",
 "Form 4: think about your A-Level stream - explore Career Pathways.",
 "Form 4: look out for USAP Community School applications.",
 "Lower Six: practise for any tests your routes need.",
 "Exam season is close: past papers, every day.",
 "Exams: rest, eat well, and do your best.",
 "Exams: rest, eat well, and do your best.",
 "Holidays: build your documents folder and read one book."
];
