/* Nhaka Academy - free learning. We link out; we host nothing. */
var PASSPORT = [
 "Find Zimbabwe, your province and 10 other African countries on a world map",
 "Name the 7 continents and 5 oceans",
 "Know what the UN, African Union and SADC do",
 "Explain inflation to a friend in two sentences",
 "Name 5 of the world's biggest companies and what they make",
 "Know what a share and a stock exchange are",
 "Make a simple monthly budget",
 "Know the difference between saving and investing",
 "Spot a scam message or pyramid scheme",
 "Write and send a formal email",
 "Type at 25 words per minute",
 "Write your first lines of code (Scratch or Python)",
 "Explain what AI is - and one thing it cannot do",
 "Use a spreadsheet to add up a column",
 "Know the world's top 15 universities and one that funds students from Africa",
 "Know the difference between a diploma, bachelor's, master's and PhD",
 "Read one news story from a global source and one from a local source",
 "Check a claim on Africa Check before sharing it",
 "Take the Gapminder world quiz",
 "Look at Zimbabwe's numbers on Our World in Data",
 "Read one full book from Project Gutenberg or African Storybook",
 "Watch one TED talk and summarise it",
 "Visit a world museum on Google Arts & Culture",
 "Learn 20 words in a new language",
 "Explain how climate change affects farming in Gokwe",
 "See a rocket launch or the Moon up close on NASA's website",
 "Name 3 Africans who changed their field",
 "Explain how mobile money works",
 "Give a 2-minute talk to your class",
 "Write down one problem in your community and one idea to fix it"
];

var TOP_UNIS = { source:"QS World University Rankings 2027", url:"https://www.topuniversities.com/world-university-rankings", list:[
 ["1","Massachusetts Institute of Technology (MIT)","USA","https://www.mit.edu"],
 ["=2","Imperial College London","UK","https://www.imperial.ac.uk"],
 ["=2","Stanford University","USA","https://www.stanford.edu"],
 ["4","University of Oxford","UK","https://www.ox.ac.uk"],
 ["5","Harvard University","USA","https://www.harvard.edu"],
 ["6","University of Cambridge","UK","https://www.cam.ac.uk"],
 ["7","California Institute of Technology (Caltech)","USA","https://www.caltech.edu"],
 ["=8","ETH Zurich","Switzerland","https://ethz.ch"],
 ["=8","University College London (UCL)","UK","https://www.ucl.ac.uk"],
 ["10","National University of Singapore (NUS)","Singapore","https://www.nus.edu.sg"],
 ["11","The University of Hong Kong","Hong Kong SAR","https://www.hku.hk"],
 ["12","Nanyang Technological University (NTU)","Singapore","https://www.ntu.edu.sg"],
 ["13","Peking University","China","https://www.pku.edu.cn"],
 ["14","Tsinghua University","China","https://www.tsinghua.edu.cn"],
 ["15","University of Pennsylvania","USA","https://www.upenn.edu"]
]};

/* Trending - replaced by TRENDING_CSV if set: topic, why, link */
var TRENDING = [
 {topic:"AI agents",why:"Software that can plan and carry out tasks for people.",link:"https://en.wikipedia.org/wiki/Intelligent_agent"},
 {topic:"Quantum computing",why:"A new kind of computer that uses the rules of the very small.",link:"https://en.wikipedia.org/wiki/Quantum_computing"},
 {topic:"Computer chips (semiconductors)",why:"The tiny parts inside every phone - and a global race to make them.",link:"https://en.wikipedia.org/wiki/Semiconductor"},
 {topic:"Renewable energy and batteries",why:"Solar, wind and storage - including lithium, which Zimbabwe mines.",link:"https://en.wikipedia.org/wiki/Renewable_energy"},
 {topic:"Climate change",why:"Why the weather is changing and what it means for farming.",link:"https://simple.wikipedia.org/wiki/Climate_change"},
 {topic:"Space exploration",why:"Return trips to the Moon, private rockets and African satellites.",link:"https://en.wikipedia.org/wiki/Space_exploration"},
 {topic:"Gene editing (CRISPR)",why:"A tool that can change DNA to fight disease or improve crops.",link:"https://en.wikipedia.org/wiki/CRISPR_gene_editing"},
 {topic:"Digital money",why:"Mobile money, cryptocurrency and digital currencies from central banks.",link:"https://en.wikipedia.org/wiki/Digital_currency"},
 {topic:"Electric vehicles",why:"Cars and buses that run on batteries instead of fuel.",link:"https://en.wikipedia.org/wiki/Electric_vehicle"},
 {topic:"Cybersecurity",why:"Protecting people's money and data from online criminals.",link:"https://en.wikipedia.org/wiki/Computer_security"}
];

var EXCHANGES = [
 ["Zimbabwe Stock Exchange (ZSE)","Harare","https://www.zse.co.zw"],
 ["Victoria Falls Stock Exchange (VFEX)","Zimbabwe, trades in US dollars","https://www.vfex.exchange"],
 ["Johannesburg Stock Exchange (JSE)","South Africa - Africa's largest","https://www.jse.co.za"],
 ["New York Stock Exchange (NYSE)","USA","https://www.nyse.com"],
 ["Nasdaq","USA - many tech companies","https://www.nasdaq.com"],
 ["London Stock Exchange (LSE)","UK","https://www.londonstockexchange.com"]
];

/* Academy sections: t title, d description, items [title, note, url, tag] tag: offline|data-light|video */
var ACADEMY = [
 {id:"tech",t:"Tech Skills",d:"The skills every field now needs - from typing to programming.",items:[
  ["Harvard CS50x","The world's most famous free intro to computer science.","https://cs50.harvard.edu/x/",""],
  ["freeCodeCamp","Learn to code by doing; text-based and light on data.","https://www.freecodecamp.org","data-light"],
  ["Scratch (MIT)","Code by snapping blocks together - perfect first step.","https://scratch.mit.edu",""],
  ["Khan Academy: Computing","Free lessons in programming and computer science.","https://www.khanacademy.org/computing",""],
  ["MIT OpenCourseWare","Real MIT course notes, problem sets and exams - free.","https://ocw.mit.edu",""],
  ["Python.org beginners' guide","Start with the world's most popular beginner language.","https://www.python.org/about/gettingstarted/","data-light"],
  ["Typing.com","Learn to touch-type - a quiet superpower.","https://www.typing.com","data-light"],
  ["Code.org","Short, fun coding lessons for beginners.","https://code.org",""]]},
 {id:"ai",t:"AI, Digital and Robotics",d:"Understand the technologies changing every job - and how to use them well and honestly.",items:[
  ["Elements of AI","A free, non-technical course explaining what AI is.","https://www.elementsofai.com","data-light"],
  ["Harvard CS50 AI","Go deeper: how AI systems actually work.","https://cs50.harvard.edu/ai/",""],
  ["Arduino","Build electronics and simple robots.","https://www.arduino.cc",""],
  ["micro:bit","A tiny programmable computer for learning robotics.","https://microbit.org",""],
  ["Wokwi","Simulate electronics and Arduino projects in your browser - no parts needed.","https://wokwi.com",""],
  ["Tinkercad","Free 3D design and circuit simulation.","https://www.tinkercad.com",""],
  ["Using AI honestly","Use AI to explain and check, not to write your essays. Copied work gets applications rejected.","",""]]},
 {id:"money",t:"The Global Economy and Your Money",d:"How the world economy works, the biggest companies, stock exchanges, personal finance and career skills.",items:[
  ["Khan Academy: Economics","Short lessons on inflation, GDP, trade and markets.","https://www.khanacademy.org/economics-finance-domain",""],
  ["Khan Academy: Personal finance","Budgeting, saving, interest and loans.","https://www.khanacademy.org/college-careers-more/personal-finance",""],
  ["Investopedia","Plain explanations of any finance word you meet.","https://www.investopedia.com","data-light"],
  ["World Bank: Zimbabwe","Zimbabwe's economy in numbers.","https://www.worldbank.org/en/country/zimbabwe","data-light"],
  ["IMF","What the International Monetary Fund does.","https://www.imf.org",""],
  ["Spotting pyramid schemes","If it promises fast, guaranteed returns for bringing in others, it is a scam.","https://en.wikipedia.org/wiki/Pyramid_scheme","data-light"]]},
 {id:"world",t:"Understanding the World",d:"Geography, how the world is governed, and the world in numbers.",items:[
  ["Google Earth","Fly to any city, university or mountain.","https://earth.google.com",""],
  ["United Nations","What the UN does and its Sustainable Development Goals.","https://www.un.org",""],
  ["African Union","Africa's union of 55 member states.","https://au.int",""],
  ["SADC","Southern Africa's regional community - Zimbabwe is a member.","https://www.sadc.int",""],
  ["Our World in Data","Charts on health, education, money and more - for every country.","https://ourworldindata.org",""],
  ["Gapminder","Take the quiz - most adults get the world wrong.","https://www.gapminder.org",""],
  ["Constitution of Zimbabwe","Read your rights. Veritas publishes Zimbabwe's laws free.","https://www.veritaszim.net","data-light"]]},
 {id:"news",t:"Reading the News Well",d:"Follow the world and learn to tell real news from fake.",items:[
  ["BBC News Africa","Global and African news.","https://www.bbc.com/news/world/africa",""],
  ["Reuters","Fast, factual world news.","https://www.reuters.com",""],
  ["Al Jazeera","World news with strong Africa coverage.","https://www.aljazeera.com",""],
  ["Africa Check","Fact-checks claims made in Africa.","https://africacheck.org","data-light"]]},
 {id:"science",t:"Science and the Future",d:"Space, climate and health - what's being discovered now.",items:[
  ["NASA","Space missions, images and student resources.","https://www.nasa.gov",""],
  ["NASA Climate Kids","Climate explained simply.","https://climatekids.nasa.gov","data-light"],
  ["WHO","Reliable health information from the World Health Organization.","https://www.who.int",""],
  ["Khan Academy: Science","Biology, chemistry and physics lessons.","https://www.khanacademy.org/science",""]]},
 {id:"think",t:"Thinking and Communicating",d:"Logic, debate, speaking, writing and languages.",items:[
  ["TED Talks","Short talks by people who changed their fields.","https://www.ted.com/talks",""],
  ["Duolingo","Free French, Portuguese, Spanish, Mandarin and more.","https://www.duolingo.com",""],
  ["Khan Academy: Grammar","Write clear English.","https://www.khanacademy.org/humanities/grammar",""],
  ["Art of Problem Solving","Maths olympiad-style problems and resources.","https://artofproblemsolving.com",""]]},
 {id:"read",t:"Reading and Culture",d:"Free books, world culture and African achievers.",items:[
  ["Project Gutenberg","70,000+ free classic books.","https://www.gutenberg.org","data-light"],
  ["Open Library","Borrow books digitally, free.","https://openlibrary.org",""],
  ["African Storybook","Free African stories, some in Shona.","https://www.africanstorybook.org","data-light"],
  ["Google Arts & Culture","Visit museums around the world.","https://artsandculture.google.com",""]]},
 {id:"start",t:"Starting Things",d:"Entrepreneurship and innovation - big ideas come from Africa too.",items:[
  ["Y Combinator Startup School","Free course from the world's best-known startup programme.","https://www.startupschool.org",""],
  ["Mobile money in Africa","How M-Pesa and EcoCash changed how Africans pay.","https://en.wikipedia.org/wiki/Mobile_payment","data-light"],
  ["Zipline","Drones delivering medicines in Rwanda and Ghana.","https://www.flyzipline.com",""]]},
 {id:"offline",t:"Learn Offline",d:"Download once, learn forever - no data needed afterwards.",items:[
  ["Kiwix","All of Wikipedia on a phone or memory card, readable without internet.","https://kiwix.org","offline"],
  ["Kolibri (Learning Equality)","Khan Academy and other lessons, offline - ideal for a school computer.","https://learningequality.org/kolibri/","offline"],
  ["This website","Open nhakascholars.org once and it saves itself on your phone. Add it to your home screen.","","offline"]]}
];

var AFRICANS = [
 ["Wangari Maathai","Kenya","Environmentalist; first African woman to win the Nobel Peace Prize."],
 ["Strive Masiyiwa","Zimbabwe","Founded Econet; a global business leader and philanthropist."],
 ["Dixon Chibanda","Zimbabwe","Psychiatrist who created the Friendship Bench, used in several countries."],
 ["Chimamanda Ngozi Adichie","Nigeria","Writer read around the world."],
 ["Philip Emeagwali","Nigeria","Computer scientist known for supercomputing work."],
 ["Ellen Johnson Sirleaf","Liberia","First elected female head of state in Africa."],
 ["Tsitsi Dangarembga","Zimbabwe","Award-winning novelist and filmmaker."]
];
