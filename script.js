
const $ = id => document.getElementById(id);

const TIME_LIMIT = 15;
const QUESTIONS_PER_GAME = 10;
const POINTS_PER_CORRECT_ANSWER = 10;

const characterQuestions = [
  ["Who hid the Israelite spies in Jericho?", "Rahab", ["Rahab","Jael","Deborah","Abigail"], "Joshua 2", "Old Testament", "Rahab hid the spies and helped them escape."],
  ["Which judge made a vow that led to a tragic family event?", "Jephthah", ["Gideon","Jephthah","Samson","Ehud"], "Judges 11", "Old Testament", "Jephthah made a vow before going to fight the Ammonites."],
  ["Who killed Sisera with a tent peg?", "Jael", ["Deborah","Jael","Ruth","Michal"], "Judges 4:21", "Old Testament", "Jael killed Sisera while he was sleeping."],
  ["Who was the mother of the prophet Samuel?", "Hannah", ["Peninnah","Hannah","Abigail","Naomi"], "1 Samuel 1", "Old Testament", "Hannah prayed for a son and later dedicated Samuel to the Lord."],
  ["Which king cut up and burned Jeremiah's scroll?", "Jehoiakim", ["Josiah","Zedekiah","Jehoiakim","Hezekiah"], "Jeremiah 36", "Old Testament", "King Jehoiakim burned the scroll as it was read."],
  ["Who was the Cushite official who rescued Jeremiah from the cistern?", "Ebed-melech", ["Baruch","Ebed-melech","Gedaliah","Shaphan"], "Jeremiah 38", "Old Testament", "Ebed-melech appealed to the king and helped rescue Jeremiah."],
  ["Which prophet confronted King David over his sin with Bathsheba?", "Nathan", ["Gad","Nathan","Elijah","Elisha"], "2 Samuel 12", "Old Testament", "Nathan told David the parable of the rich man and the poor man's lamb."],
  ["Who succeeded Elijah as prophet?", "Elisha", ["Isaiah","Elisha","Jeremiah","Hosea"], "2 Kings 2", "Old Testament", "Elisha received Elijah's mantle and a double portion of his spirit."],
  ["Who was the priest that found the Book of the Law during Josiah's reign?", "Hilkiah", ["Abiathar","Hilkiah","Zadok","Ezra"], "2 Kings 22", "Old Testament", "Hilkiah found the Book of the Law in the temple."],
  ["Which woman became a judge and prophetess in Israel?", "Deborah", ["Miriam","Deborah","Huldah","Esther"], "Judges 4:4", "Old Testament", "Deborah judged Israel and gave Barak instructions."],
  ["Who was Moses' father-in-law?", "Jethro", ["Laban","Jethro","Abimelech","Elkanah"], "Exodus 3:1", "Old Testament", "Jethro was the priest of Midian and Moses' father-in-law."],
  ["Who was the father of Bezalel, the craftsman of the tabernacle?", "Uri", ["Hur","Uri","Aaron","Eleazar"], "Exodus 31:2", "Old Testament", "Bezalel was the son of Uri, from the tribe of Judah."],
  ["Which king asked God for wisdom instead of riches?", "Solomon", ["Saul","David","Solomon","Rehoboam"], "1 Kings 3:5-12", "Old Testament", "Solomon asked for an understanding heart to judge the people."],
  ["Who was the Moabite woman who became the great-grandmother of David?", "Ruth", ["Orpah","Ruth","Tamar","Rahab"], "Ruth 4:13-17", "Old Testament", "Ruth became the wife of Boaz and ancestor of David."],
  ["Who was the father of King Hezekiah?", "Ahaz", ["Uzziah","Ahaz","Jotham","Manasseh"], "2 Kings 18:1", "Old Testament", "Hezekiah was the son of Ahaz."],
  ["Which apostle was also called Didymus?", "Thomas", ["Andrew","Thomas","Philip","Matthew"], "John 11:16", "New Testament", "Didymus means twin."],
  ["Who was the young man who fell from a window while Paul was preaching?", "Eutychus", ["Tychicus","Eutychus","Timothy","Titus"], "Acts 20:9", "New Testament", "Eutychus fell from the third floor and was taken up alive."],
  ["Who was the seller of purple cloth from Thyatira who welcomed Paul?", "Lydia", ["Priscilla","Lydia","Phoebe","Dorcas"], "Acts 16:14-15", "New Testament", "Lydia and her household were baptised."],
  ["Who was the Roman centurion who received Peter in Caesarea?", "Cornelius", ["Julius","Cornelius","Sergius Paulus","Claudius"], "Acts 10", "New Testament", "Cornelius was a devout centurion who received Peter's message."],
  ["Who was the silversmith who opposed Paul's preaching in Ephesus?", "Demetrius", ["Alexander","Demetrius","Tertullus","Gallio"], "Acts 19:24", "New Testament", "Demetrius made silver shrines of Diana."],
  ["Who was the runaway slave mentioned in Paul's letter to Philemon?", "Onesimus", ["Tychicus","Onesimus","Aristarchus","Epaphroditus"], "Philemon 10-16", "New Testament", "Paul appealed to Philemon to receive Onesimus as a brother."],
  ["Who was the young man Paul left in Crete to organise the churches?", "Titus", ["Timothy","Titus","Luke","Silas"], "Titus 1:5", "New Testament", "Paul left Titus in Crete to set things in order."],
  ["Who was the mother of John Mark?", "Mary", ["Elizabeth","Mary","Salome","Martha"], "Acts 12:12", "New Testament", "The believers gathered at Mary's house to pray for Peter."],
  ["Who was the prophetess who recognised Jesus as a child in the temple?", "Anna", ["Elizabeth","Anna","Martha","Mary Magdalene"], "Luke 2:36-38", "New Testament", "Anna gave thanks to God and spoke about Jesus."],
  ["Who was the high priest when Jesus was arrested and tried?", "Caiaphas", ["Annas","Caiaphas","Gamaliel","Nicodemus"], "Matthew 26:57", "New Testament", "Jesus was taken to Caiaphas, the high priest."]
];

const scriptureQuestions = [
  ["In Romans, what does Paul say is the wages of sin?", "Death", ["Sickness","Death","Poverty","Fear"], "Romans 6:23", "New Testament", "Paul contrasts the wages of sin with God's gift of eternal life."],
  ["According to James, faith without what is dead?", "Works", ["Prayer","Works","Knowledge","Hope"], "James 2:26", "New Testament", "James teaches that genuine faith is demonstrated through action."],
  ["In Hebrews, what is faith described as?", "The substance of things hoped for", ["The substance of things hoped for","The reward of riches","The absence of trials","The gift of prophecy"], "Hebrews 11:1", "New Testament", "Hebrews describes faith as the substance of things hoped for and evidence of things not seen."],
  ["According to Galatians, what is the fruit of the Spirit?", "Love, joy, peace and other godly qualities", ["Wealth and success","Love, joy, peace and other godly qualities","Power and authority","Knowledge and fame"], "Galatians 5:22-23", "New Testament", "Paul lists the fruit of the Spirit, including love, joy, peace and temperance."],
  ["In Ephesians, what is the sword of the Spirit?", "The word of God", ["Prayer","The word of God","Faith","Salvation"], "Ephesians 6:17", "New Testament", "The sword of the Spirit is the word of God."],
  ["According to 1 Peter, believers are described as what kind of priesthood?", "A royal priesthood", ["A royal priesthood","A priesthood of kings","A priesthood of angels","A priesthood of judges"], "1 Peter 2:9", "New Testament", "Peter calls believers a chosen generation and a royal priesthood."],
  ["In Micah, what does the Lord require of people?", "To do justly, love mercy and walk humbly", ["To seek wealth","To do justly, love mercy and walk humbly","To build great cities","To avoid all people"], "Micah 6:8", "Old Testament", "Micah summarises what God requires in terms of justice, mercy and humility."],
  ["According to Habakkuk, the just shall live by what?", "Faith", ["Sight","Faith","Strength","Wisdom"], "Habakkuk 2:4", "Old Testament", "The righteous live by faith."],
  ["In Proverbs, what is said to be better than great riches?", "A good name", ["A large house","A good name","Long life","Political power"], "Proverbs 22:1", "Old Testament", "A good name is better than great riches."],
  ["In Ecclesiastes, what is the conclusion of the whole matter?", "Fear God and keep His commandments", ["Pursue pleasure","Fear God and keep His commandments","Seek riches","Avoid work"], "Ecclesiastes 12:13", "Old Testament", "The writer concludes that people should fear God and keep His commandments."],
  ["According to 2 Timothy, all Scripture is given by what?", "Inspiration of God", ["Human wisdom","Inspiration of God","The traditions of men","The angels"], "2 Timothy 3:16", "New Testament", "Paul says Scripture is given by inspiration of God."],
  ["In Colossians, what is described as the bond of perfectness?", "Charity", ["Knowledge","Charity","Patience","Faith"], "Colossians 3:14", "New Testament", "Charity, or love, binds the virtues together."],
  ["According to 1 Corinthians, which is the greatest among faith, hope and charity?", "Charity", ["Faith","Hope","Charity","Wisdom"], "1 Corinthians 13:13", "New Testament", "Paul says the greatest of these is charity."],
  ["In the book of Job, what did Job refuse to curse?", "God", ["His friends","God","His wealth","His family"], "Job 2:9-10", "Old Testament", "Job refused his wife's suggestion to curse God."],
  ["Which book says that the tongue is a fire?", "James", ["Jude","James","Hebrews","Romans"], "James 3:6", "New Testament", "James warns about the destructive power of the tongue."],
  ["In the book of Amos, what did God say should roll down like waters?", "Judgment", ["Wealth","Judgment","Armies","Knowledge"], "Amos 5:24", "Old Testament", "Amos calls for judgment to run down as waters and righteousness as a mighty stream."],
  ["According to John 1, what was in the beginning with God?", "The Word", ["The angels","The Word","The church","The law"], "John 1:1", "New Testament", "John identifies the Word as being with God in the beginning."],
  ["In Psalm 51, what kind of heart did David ask God to create in him?", "A clean heart", ["A powerful heart","A clean heart","A wealthy heart","A fearless heart"], "Psalm 51:10", "Old Testament", "David prayed for a clean heart and a right spirit."],
  ["According to Philippians, believers should let the mind of whom be in them?", "Christ Jesus", ["Moses","Christ Jesus","David","Abraham"], "Philippians 2:5", "New Testament", "Paul urges believers to have the mind of Christ."],
  ["In 1 John, God is described as what?", "Love", ["Fire only","Love","A distant ruler","An earthly king"], "1 John 4:8", "New Testament", "John teaches that God is love."]
];

const timelineQuestions = [
  ["Which event took place during the reign of King Hezekiah?", "Jerusalem was threatened by Sennacherib", ["Jerusalem was threatened by Sennacherib","The temple was first built","The northern kingdom was established","The walls of Jericho fell"], "2 Kings 18-19", "Old Testament", "Sennacherib invaded Judah during Hezekiah's reign."],
  ["Which event occurred during the reign of Josiah?", "The Book of the Law was discovered in the temple", ["The Book of the Law was discovered in the temple","The kingdom divided","The ark was captured by the Philistines","The temple was destroyed"], "2 Kings 22", "Old Testament", "Hilkiah found the Book of the Law during repairs to the temple."],
  ["What happened after the northern kingdom of Israel fell to Assyria?", "Many Israelites were taken into exile", ["Many Israelites were taken into exile","The temple was rebuilt immediately","David became king","The Exodus began"], "2 Kings 17", "Old Testament", "Assyria conquered Samaria and carried people away."],
  ["Which event came after the Babylonian exile began?", "The return under Zerubbabel", ["The return under Zerubbabel","The Exodus","The reign of Saul","The conquest of Jericho"], "Ezra 1-2", "Old Testament", "Cyrus permitted the exiles to return."],
  ["Which event happened before Nehemiah rebuilt Jerusalem's walls?", "The return of some exiles to Jerusalem", ["The return of some exiles to Jerusalem","The birth of Jesus","The fall of Jericho","The reign of Solomon"], "Ezra and Nehemiah", "Old Testament", "Some exiles had already returned before Nehemiah's rebuilding work."],
  ["Which event happened during the reign of Ahasuerus in Esther?", "Esther became queen", ["Esther became queen","David defeated Goliath","The temple was built","Moses received the commandments"], "Esther 2", "Old Testament", "Esther became queen in the Persian Empire."],
  ["Which event took place after Jesus' ascension?", "The choosing of Matthias", ["The choosing of Matthias","The birth of Moses","The fall of Samaria","The building of the ark"], "Acts 1", "New Testament", "Matthias was chosen to take Judas' place among the apostles."],
  ["Where were believers first called Christians?", "Antioch", ["Jerusalem","Antioch","Rome","Ephesus"], "Acts 11:26", "New Testament", "The disciples were first called Christians at Antioch."],
  ["Which event occurred before Paul's shipwreck on the way to Rome?", "Paul appealed to Caesar", ["Paul appealed to Caesar","Paul wrote Revelation","Jesus was baptised","Peter preached at Pentecost"], "Acts 25-27", "New Testament", "Paul appealed to Caesar before being sent to Rome."],
  ["Which event happened during Paul's first missionary journey?", "The preaching in Cyprus and parts of Asia Minor", ["The preaching in Cyprus and parts of Asia Minor","The writing of Revelation on Patmos","The rebuilding of Jerusalem's wall","The Exodus from Egypt"], "Acts 13-14", "New Testament", "Paul and Barnabas travelled through Cyprus and Asia Minor."]
];

const deepQuestions = [
  ["Which two Old Testament books do not explicitly mention the name of God?", "Esther and Song of Solomon", ["Esther and Song of Solomon","Psalms and Proverbs","Ruth and Jonah","Ezra and Nehemiah"], "Esther; Song of Solomon", "Bible knowledge", "These two books are notable for not explicitly naming God in their text."],
  ["Which prophet saw a vision of a valley full of dry bones?", "Ezekiel", ["Daniel","Ezekiel","Isaiah","Zechariah"], "Ezekiel 37", "Prophets", "The vision represented the restoration of the house of Israel."],
  ["Which Old Testament prophet married Gomer?", "Hosea", ["Joel","Hosea","Amos","Micah"], "Hosea 1:3", "Prophets", "Hosea's marriage was used as a picture of Israel's unfaithfulness."],
  ["Which king saw the handwriting on the wall during a feast?", "Belshazzar", ["Nebuchadnezzar","Belshazzar","Darius","Cyrus"], "Daniel 5", "Kings and kingdoms", "Daniel interpreted the writing during Belshazzar's feast."],
  ["What was the name of the valley where David fought Goliath?", "The Valley of Elah", ["The Valley of Elah","The Valley of Jehoshaphat","The Valley of Achor","The Valley of Hinnom"], "1 Samuel 17:2", "Places", "The armies gathered in the Valley of Elah."],
  ["Which tribe was responsible for the service of the tabernacle?", "Levi", ["Judah","Benjamin","Levi","Ephraim"], "Numbers 3", "Old Testament", "The Levites were set apart for tabernacle service."],
  ["Which two men were appointed to help Moses hold up his hands during the battle against Amalek?", "Aaron and Hur", ["Joshua and Caleb","Aaron and Hur","Eleazar and Ithamar","Nadab and Abihu"], "Exodus 17:12", "Old Testament", "Aaron and Hur supported Moses' hands until sunset."],
  ["What was the name of the servant whose ear Peter cut off?", "Malchus", ["Malchus","Bartimaeus","Tychicus","Sosthenes"], "John 18:10", "New Testament", "John identifies the servant as Malchus."],
  ["Which Gospel records the parable of the Good Samaritan?", "Luke", ["Matthew","Mark","Luke","John"], "Luke 10:25-37", "Gospels", "The parable appears in Luke's Gospel."],
  ["Which Gospel records the raising of Lazarus?", "John", ["Matthew","Mark","Luke","John"], "John 11", "Gospels", "John gives the account of Lazarus being raised."],
  ["Who was the Roman governor who heard Paul's defence and trembled?", "Felix", ["Festus","Felix","Pilate","Gallio"], "Acts 24:25", "New Testament", "Felix became afraid when Paul reasoned about righteousness, temperance and judgment."],
  ["Which church in Revelation was described as lukewarm?", "Laodicea", ["Smyrna","Ephesus","Laodicea","Philadelphia"], "Revelation 3:14-16", "Revelation", "The church at Laodicea was warned about being lukewarm."],
  ["Which church in Revelation had left its first love?", "Ephesus", ["Ephesus","Pergamos","Thyatira","Sardis"], "Revelation 2:4", "Revelation", "Ephesus was told to remember and repent."],
  ["Which prophet was told to eat a scroll?", "Ezekiel", ["Jeremiah","Ezekiel","Haggai","Malachi"], "Ezekiel 3:1-3", "Prophets", "Ezekiel ate the scroll as part of his prophetic calling."],
  ["Who was the father of John the Baptist?", "Zechariah", ["Simeon","Zechariah","Joseph","Cleopas"], "Luke 1", "New Testament", "Zechariah and Elizabeth were the parents of John."],
  ["Which woman hid the Israelite spies under stalks of flax?", "Rahab", ["Rahab","Jael","Deborah","Abigail"], "Joshua 2:6", "Old Testament", "Rahab hid the spies on the roof under stalks of flax."],
  ["Which king of Judah was struck with leprosy after unlawfully burning incense?", "Uzziah", ["Uzziah","Ahaz","Manasseh","Josiah"], "2 Chronicles 26:16-21", "Kings and kingdoms", "Uzziah became proud and entered the temple to burn incense."],
  ["Which prophet was instructed to lie on his side for a symbolic number of days?", "Ezekiel", ["Isaiah","Ezekiel","Jeremiah","Hosea"], "Ezekiel 4", "Prophets", "Ezekiel's actions represented the years of Israel and Judah's wrongdoing."],
  ["Which New Testament letter was addressed to a woman named in its opening greeting as a chosen lady?", "2 John", ["1 John","2 John","Jude","Philemon"], "2 John 1", "New Testament", "The letter is addressed to the elect lady and her children."],
  ["Which man was chosen to replace Judas among the apostles?", "Matthias", ["Barnabas","Matthias","Silas","Stephen"], "Acts 1:26", "New Testament", "Matthias was numbered with the eleven apostles."]
];

const allBanks = {
  character: characterQuestions,
  scripture: scriptureQuestions,
  timeline: timelineQuestions,
  deep: deepQuestions
};

const modeNames = {
  character: "Biblical People",
  scripture: "Scripture Challenge",
  timeline: "Bible History",
  deep: "Deep Bible Knowledge"
};

let mode = "";
let questions = [];
let current = 0;
let score = 0;
let correct = 0;
let wrong = 0;
let timeLeft = TIME_LIMIT;
let timer = null;
let answered = false;
let paused = false;
let soundOn = true;

const defaultProgress = {
  points: 0,
  best: 0,
  games: 0,
  answered: 0,
  correct: 0,
  history: []
};

function loadProgress() {
  try {
    return {
      ...defaultProgress,
      ...JSON.parse(localStorage.getItem("bibleChallengeProgress") || "{}")
    };
  } catch (error) {
    return { ...defaultProgress };
  }
}

let progress = loadProgress();

function saveProgress() {
  try {
    localStorage.setItem("bibleChallengeProgress", JSON.stringify(progress));
  } catch (error) {
    console.log("Progress could not be saved on this browser.");
  }
}

function updateDashboard() {
  $("totalPoints").textContent = progress.points;
  $("bestScore").textContent = progress.best;
  $("gamesPlayed").textContent = progress.games;
  $("answered").textContent = progress.answered;

  const accuracy = progress.answered
    ? Math.round(progress.correct / progress.answered * 100)
    : 0;

  $("accuracy").textContent = accuracy + "%";

  const level = progress.points >= 1000 ? "Bible Master"
    : progress.points >= 500 ? "Scholar"
    : progress.points >= 200 ? "Advanced"
    : progress.points >= 50 ? "Learner"
    : "Beginner";

  $("level").textContent = level;
}

function shuffle(array) {
  const copy = [...array];

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy;
}

function startGame(selectedMode) {
  clearInterval(timer);
  mode = selectedMode;
  questions = shuffle(allBanks[mode]).slice(0, QUESTIONS_PER_GAME);

  current = 0;
  score = 0;
  correct = 0;
  wrong = 0;
  paused = false;
  answered = false;

  $("homeScreen").classList.add("hidden");
  $("resultScreen").classList.add("hidden");
  $("gameScreen").classList.remove("hidden");
  $("pauseOverlay").classList.add("hidden");

  $("modeName").textContent = modeNames[mode];

  showQuestion();
}

function showQuestion() {
  clearInterval(timer);

  answered = false;
  paused = false;
  timeLeft = TIME_LIMIT;

  const q = questions[current];

  $("questionNumber").textContent = current + 1;
  $("gameScore").textContent = score;
  $("timer").textContent = timeLeft;
  $("timerBar").style.width = "100%";
  $("questionText").textContent = q[0];
  $("questionReference").textContent = "Reference: " + q[3];
  $("questionCategory").textContent = q[4].toUpperCase();

  $("feedback").classList.add("hidden");
  $("nextBtn").classList.add("hidden");
  $("pauseBtn").classList.remove("hidden");
  $("pauseBtn").textContent = "Ⅱ Pause";
  $("pauseOverlay").classList.add("hidden");

  $("answerOptions").innerHTML = "";

  shuffle(q[2]).forEach(option => {
    const button = document.createElement("button");
    button.className = "option-btn";
    button.textContent = option;

    button.addEventListener("click", () => {
      chooseAnswer(option, button);
    });

    $("answerOptions").appendChild(button);
  });

  startTimer();
}

function startTimer() {
  clearInterval(timer);

  timer = setInterval(() => {
    if (paused || answered) return;

    timeLeft--;

    $("timer").textContent = timeLeft;
    $("timerBar").style.width =
      (timeLeft / TIME_LIMIT * 100) + "%";

    if (timeLeft <= 5) {
      $("timerBar").style.background = "#c84b4b";
    } else {
      $("timerBar").style.background = "#348353";
    }

    if (timeLeft <= 0) {
      chooseAnswer(null, null);
    }
  }, 1000);
}

function pauseGame() {
  if (answered || paused) return;

  paused = true;
  clearInterval(timer);

  $("pauseOverlay").classList.remove("hidden");
  $("pauseBtn").textContent = "Paused";
}

function continueGame() {
  if (!paused || answered) return;

  paused = false;
  $("pauseOverlay").classList.add("hidden");
  $("pauseBtn").textContent = "Ⅱ Pause";

  startTimer();
}

function playSound(correctAnswer) {
  if (!soundOn) return;

  try {
    const audio = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();

    oscillator.connect(gain);
    gain.connect(audio.destination);

    oscillator.frequency.value = correctAnswer ? 650 : 220;
    gain.gain.value = 0.07;

    oscillator.start();
    oscillator.stop(audio.currentTime + 0.15);
  } catch (error) {
    // Sound is optional.
  }
}

function chooseAnswer(selected, clickedButton) {
  if (answered || paused) return;

  answered = true;
  clearInterval(timer);

  const q = questions[current];
  const isCorrect = selected === q[1];

  if (isCorrect) {
    score += POINTS_PER_CORRECT_ANSWER;
    correct++;
    progress.points += POINTS_PER_CORRECT_ANSWER;
    playSound(true);
  } else {
    wrong++;
    playSound(false);
  }

  progress.answered++;

  if (isCorrect) {
    progress.correct++;
  }

  document.querySelectorAll(".option-btn").forEach(button => {
    button.disabled = true;

    if (button.textContent === q[1]) {
      button.classList.add("correct");
    } else if (clickedButton && button === clickedButton) {
      button.classList.add("wrong");
    }
  });

  $("gameScore").textContent = score;

  const feedback = $("feedback");
  feedback.classList.remove("hidden");

  const heading = isCorrect
    ? "Correct! Well done!"
    : selected === null
      ? "Time is up!"
      : "Incorrect answer.";

  feedback.innerHTML =
    "<strong>" + heading + "</strong><br>" +
    "Correct answer: <b>" + q[1] + "</b><br>" +
    "<span>" + q[5] + "</span><br>" +
    "<small>Read: " + q[3] + "</small>";

  $("pauseBtn").classList.add("hidden");
  $("nextBtn").classList.remove("hidden");

  $("nextBtn").textContent =
    current === questions.length - 1
      ? "Finish Challenge"
      : "Next Question →";

  saveProgress();
  updateDashboard();
}

function nextQuestion() {
  if (paused) return;

  current++;

  if (current < questions.length) {
    showQuestion();
  } else {
    finishGame();
  }
}

function finishGame() {
  clearInterval(timer);
  paused = false;

  progress.games++;
  progress.best = Math.max(progress.best, score);

  progress.history.push({
    mode,
    score,
    date: new Date().toLocaleDateString()
  });

  if (progress.history.length > 30) {
    progress.history.shift();
  }

  saveProgress();
  updateDashboard();

  $("gameScreen").classList.add("hidden");
  $("resultScreen").classList.remove("hidden");

  $("finalScore").textContent = score;
  $("correctCount").textContent = correct;
  $("wrongCount").textContent = wrong;
}

function goHome() {
  clearInterval(timer);
  paused = false;

  $("pauseOverlay").classList.add("hidden");
  $("gameScreen").classList.add("hidden");
  $("resultScreen").classList.add("hidden");
  $("homeScreen").classList.remove("hidden");

  updateDashboard();
}

document.querySelectorAll(".game-card").forEach(card => {
  card.addEventListener("click", () => {
    startGame(card.dataset.mode);
  });
});

$("pauseBtn").addEventListener("click", pauseGame);
$("continueBtn").addEventListener("click", continueGame);
$("nextBtn").addEventListener("click", nextQuestion);
$("backBtn").addEventListener("click", goHome);
$("homeBtn").addEventListener("click", goHome);

$("playAgainBtn").addEventListener("click", () => {
  startGame(mode);
});

$("soundBtn").addEventListener("click", () => {
  soundOn = !soundOn;

  $("soundBtn").textContent =
    soundOn ? "🔊 Sound On" : "🔇 Sound Off";
});

$("resetBtn").addEventListener("click", () => {
  if (confirm("Are you sure you want to erase all your progress?")) {
    progress = {
      ...defaultProgress,
      history: []
    };

    saveProgress();
    updateDashboard();
  }
});

updateDashboard();
