const questions = [
    { q:"1. Аль шинж чанар нь голчлон баатрын цусны оноог нэмэгдүүлдэг вэ?", a:["Agility","Intelligence","Armor","Strength"], c:3 },
    { q:"2. Эдгээр баатруудаас Оког Carry тогол гэвэл?", a:["Meepo","Arc Warden","Riki","Lion"], c:2 },
    { q:"3. Дота хэдэн rank тай вэ?", a:["6","7","8","9"], c:2 },
    { q:"4. Дota 2-т хамгийн их хэрэглэгддэг хэллэг?", a:["gg ez","noob mid","1vs1 mid?","good team"], c:0 },
    { q:"5. Аль баатар үл үзэгдэх чадвартай, гэхдээ зөвхөн өөрийн сүлжсэн тор дотор?", a:["Bounty","Broodmother","Riki","Аль нь ч биш"], c:3 },
  
    { q:"6. Ti 2025 аль баг түрүүлсэн бэ?", a:["Liquid","Tundra","Falcons","Spirit"], c:2 },
    { q:"7. Батана сугын хамгийн их тоглосон баатар?", a:["Pudge","Witch doctor","Shadow Shaman","Invoker"], c:1 },
    { q:"8. Бямба амьдралдаа Meepo гоор тоглосон эсэх?", a:["Random оор pick лж тоглосон","Custom game нь дээр тоглосон","Ээ бүү үзэгд тоглоогүй","Нууцхан байнга тоглодог"], c:2 },
    { q:"9. Slark dota 1 дээр ямар нэртэй байсан бэ?", a:["Rexxar","Gondar","Anub'seran","Murloc"], c:3 },
    { q:"10. Нэмэлт item авалгүйгээр үндсэн бүх скиллээрээ Pure damage хийдэг баатар?", a:["Spectre","Timbersaw","Meepo","Queen of pain"], c:1 },
  
    { q:"11. Анхны TI тэмцээний нийт шагналын сан(usd)?", a:["1,000,000","1,500,000","1,600,000","2,000,000"], c:2 },
    { q:"12. TI 10 болдог жилд ямар баатар шинээр орж ирсэн бэ?", a:["Marci","Ringmaster","Snapfire","Voidspirit"], c:0 },
    { q:"13. Dota plus 1 сарын үнэ?", a:["1.99$","2.99$","3.99$","4.99$"], c:2 },
    { q:"14. Бүх цаг үед хамгийн их тоглодсон баатар?", a:["Earthshaker","Sniper","Pudge","Shadow fiend"], c:2 },
    { q:"15. Нийт хэдэн баатар байгаа вэ?", a:["112","127","100","122"], c:1 }
  ];
  
  const ladder = [
    "₮100","₮200","₮300","₮500","₮1,000",
    "₮2,000","₮4,000","₮8,000","₮16,000",
    "₮32,000","₮64,000","₮125,000",
    "₮250,000","₮500,000","₮1,000,000"
  ];
  
  let current = 0;
  let time = 30;
  let timerInterval;
  let used5050 = false;
  
  const timerEl = document.getElementById("timer");
  const qEl = document.getElementById("question");
  const ladderEl = document.getElementById("ladder");
  
  const sounds = {
    correct: new Audio("sounds/correct.mp3"),
    wrong: new Audio("sounds/wrong.mp3"),
    timer: new Audio("sounds/timer.mp3")
  };
  
  function play(sound) {
    sound.currentTime = 0;
    sound.play();
  }
  
  function loadQuestion() {
    qEl.innerText = questions[current].q;
    questions[current].a.forEach((text, i) => {
      const btn = document.getElementById("a"+i);
      btn.innerText = text;
      btn.className = "";
      btn.style.display = "block";
    });
    ladderEl.innerText = "Одоогийн шагнал: " + ladder[current];
    document.getElementById("audience").classList.add("hidden");
    resetTimer();
  }
  
  function resetTimer() {
    clearInterval(timerInterval);
    time = 30;
    timerEl.innerText = time;
    timerInterval = setInterval(() => {
      time--;
      timerEl.innerText = time;
      if (time <= 5) play(sounds.timer);
      if (time === 0) lose();
    }, 1000);
  }
  
  function selectAnswer(i) {
    clearInterval(timerInterval);
    if (i === questions[current].c) {
      play(sounds.correct);
      document.getElementById("a"+i).classList.add("correct");
      setTimeout(next, 800);
    } else {
      play(sounds.wrong);
      document.getElementById("a"+i).classList.add("wrong");
      lose();
    }
  }
  
  function next() {
    current++;
    if (current === questions.length) win();
    else loadQuestion();
  }
  
  function lose() {
    end("❌ Хожигдлоо");
  }
  
  function win() {
    end("🎉 ТИЙМЭЭ ХОНГОР МИНЬ ЧАДЛАА!");
  }
  
  function end(text) {
    document.querySelector(".answers").classList.add("hidden");
    qEl.classList.add("hidden");
    document.getElementById("end").classList.remove("hidden");
    document.getElementById("endText").innerText = text;
  }
  
  function restart() {
    location.reload();
  }
  
  /* Lifelines */
  function use5050() {
    if (used5050) return;
    used5050 = true;
    let wrong = [0,1,2,3].filter(i => i !== questions[current].c);
    wrong.slice(0,2).forEach(i => {
      document.getElementById("a"+i).style.display = "none";
    });
  }
  
  function phoneFriend() {
    alert("📞 Найзын бодол: " +
      questions[current].a[questions[current].c]);
  }
  
  function askAudience() {
    document.getElementById("audience").classList.remove("hidden");
    for (let i=0;i<4;i++) {
      let percent = i === questions[current].c
        ? Math.floor(Math.random()*30)+50
        : Math.floor(Math.random()*20);
      const bar = document.getElementById("bar"+i);
      bar.style.width = percent+"%";
      bar.innerText = questions[current].a[i]+" – "+percent+"%";
    }
  }
  
  loadQuestion();
  