// JS-fil

// Startvärden
// Tillför att koden ska fungera som den ska
var level
var options = document.getElementsByClassName("options")
var questions = []
var answers = []
var position = 0
var minute = 4
var seconds = 60
var level_selector = document.getElementById("showdifficulties")
var difficulties = document.getElementById("difficulties")


// Alla frågorna för quizet. Nyckeln visar vilken svårhetsgrad det är
var math_questions = {
    "1" : ["Vad är 1+1?", "Vilket tal är Störst?", "Vilket tal är minst?", "Vad är 5-2?", "Vilket tal är större än 6?", "Vilket tal är mindre än 4?", "Vad är 5+2?", "Vad är 9-7?", "Vad är 1+1+1?", "Vad är 4-4?", "Vilket tal är mindre än 1?", "vilket tal är större än 6?"],
    "2" : ["Vad är 2+3?", "Vilket tal är Störst?", "Vilket tal är minst?", "Vad är 12-3?", "Vilket tal är större än 10?", "Vilket tal är mindre än 9?", "Vad är 10+9?", "Vad är 5-2-3?", "Vad är symbolen för något: = ?", "Vad är 12-12?", "Vilket tal är mindre än 4?", "vilket tal är större än 3?"],
    "3" : ["Vad är 3*4?", "Vilket tal är Störst?", "Vilket tal är minst?", "Vad är 35-17?", "Vilket tal är större än 42?", "Vilket tal är mindre än 22?", "Vad är 1-1?", "Vad är 2*2-2?", "Vilket tal kommer efter 19?", "Vad är 12*0?", "Vilket tal är mindre än 14?", "vilket tal är större än 46?"],
    "4" : ["Vad är 50/5?", "Vilket tal är Störst?", "Vilket tal är minst?", "Vad är 102-2?", "Vad är 5*6?", "Vad är 8*7?", "Vad är 20*3?", "Vad är 2*2*2*2?", "Vilket tal kommer efter 100?", "Vad är 12*2/2?", "Vilket tal är mindre än 43?", "Vilket tal är större än 199?"],
    "5" : ["Vad är 5*5*5?", "Vilken figur har 3 hörn?", "Är kvadrat och fyrhörning samma sak?", "Vad är 206+478?", "Vad är 6*4/2?", "Vad är en kant för något?", "Vad är 20*3+60?", "Vad är 2*2*2*2*2*2*2?", "Vilket tal kommer efter 999?", "Vad är 14*2+20/5?", "Vad är geometri för något?", "Vad är integralen av 5x^3+0.756x^2-435x-3553/264 om undregränsen är x=1 och övregränsen är x=4.4456?"],
    "6" : ["Vad är (5+6)*3?", "Vilken figur har 5 hörn?", "Vinkelsumman i en triangel?", "Vad är 958+1004?", "Vad är 20*5/5?", "Vad för operation gör: + ?", "Vad är 20*3+60-3*7?", "Vad är 2*2*2*2*4*2*2*2*2*2?", "Vilket tal kommer efter 999999?", "Vad är 14*2+20/5-1*999*0?", "Vad är omkrets för något?", "Vad är omkretsen av en fyrhörning där två sidor är 6cm lång, en är 5cm läng och den sista är 8cm lång?"],
    "7" : ["Vad är (5+6)*(6-2)?", "Vad är en variabel för något?", "Vad betecknar oftast en variabel?", "Vad är 8475+175-5715?", "Vad är 10*7-245/5?", "Stämmer likheten 5*2 = 3+2+5?", "Vad är 20*3+60-3*7+49/7?", "Vad är 2*2*2*2*4*2*2*2*2*2*2*2*2*2*2*2*2*2*2?", "Finns det något max tal?", "Vad är 27*3+45/5-1*999*0?", "Vad är arean för något?", "Vad är förkortningen på 3+3+3+3?"],
    "8" : ["Vad är (5+6)*(6-2)*(2-5)?", "Vad är en ekvation för något?", "Vad är ett uttryck för något?", "Vad är 20*3-79?", "Vad är -5*7/-5?", "Vad är svaret till ekvationen x+2 = 3?", "Finns det tal mindre än noll?", "Vad är 2*2*2*2*4*2*2*2*2*2*-2*2*2*2*2*2*2*2*2*2?", "Varför kan sträckor, areor och liknande inte vara negativa?", "Vad är -5-7+-2--9", "Hur lyder pythagoras sats?", "Vad är formeln för arean av en triangel?"],
    "9" : ["Vad är (5+6)*(6-2)*(2-5)*-10?", "Vad är en funktion för något?", "Vad menas med att något är upphöjt?", "Vad är √4?", "Vad är motsatsen till uphöjt?", "Vad är svaret till ekvationen x^2 = 16?", "Vad kallas 1/100 också?", "Hur kan man skriva 2*2*2*2*2*2*2*2*2*2*2*2*2*2*2*2*2*2*2*2 på ett annat sätt?", "Varför används grundpotensform?", "Är 4 < 7 sant?", "Varför kan man inte ta roten ur ett negativt tal?", "Vad är ett typvärde?"],
}

// Alla svaren till quizet. Nyckeln visar vilken svårhetsgrad det är
var math_answers = {
    "1" : ["2", "8", "1", "3", "9", "0", "7", "2", "3", "0", "0", "8"],
    "2" : ["5", "14", "4", "9", "13", "6", "19", "0", "Lika med tecken", "0", "3", "17"],
    "3" : ["12", "56", "29", "18", "75", "13", "0", "2", "20", "0", "13", "99"],
    "4" : ["10", "167", "46", "100", "30", "56", "60", "16", "101", "12", "13", "200"],
    "5" : ["125", "Triangel", "Inte alltid", "684", "12", "Linje mellan två hörn", "120", "128", "1000", "32", "Matte med figurer och former", "-3618.53"],
    "6" : ["33", "Pentagon", "180", "1962", "20", "Addition", "99", "2048", "1000000", "32", "Längden av en figurs sidor kombinerat", "25 cm"],
    "7" : ["44", "Något vars värde varierar", "Bokstäver", "2935", "21", "Ja", "106", "1048576", "Nej", "90", "Hur stor yta en figur har", "4*3"],
    "8" : ["-132", "En likhet som innehåller en variabel", "Olika termer som adderas eller liknande fast har inget lika med tecken", "-19", "7", "x=1", "Ja", "-2097152", "Hur kan något som ska finnas vara mindre än noll", "-1", "a^2+b^2=c^2", "A=b*h/2"],
    "9" : ["1320", "Något som tar emot ett värde och ger ut ett annat värde", "Upphöjda talet ska multipluceras med sig själv så många gånger det står", "+-2", "Rotenur", "x=+-4", "Procent", "2^20", "Enkelt sätt att skriva stora tal", "Ja", "Vilket tal gånger sig själv blir negativt", "Det tal som återkommer oftast inom en viss data"],
}

// Alla de olika alternativen för knapparna. Nyckeln visar vilken svårhetsgrad. Hittar rätt alternativ med hjälp av index
var math_options = {
    "1" : [
        ["2", "1", "4"], ["0", "5", "8"], ["2", "1", "5"], ["2", "5", "3"], ["1", "4", "9"], ["5", "0", "7"], ["7", "6", "8"], ["6", "2", "9"], ["3", "2", "6"], ["8", "4", "0"], ["2", "0", "9"], ["8", "6", "3"]
    ],
    "2" : [
        ["3", "5", "23"], ["9", "2", "14"], ["4", "8", "18"], ["2", "9", "7"], ["11", "3", "9"], ["1", "10", "19"], ["7", "21", "19"], ["6", "0", "9"], ["Plus tecken", "Lika med tecken", "Minus tecken"], ["6", "0", "12"], ["5", "3", "16"], ["1", "0", "17"]
    ],
    "3" : [
        ["3", "12", "24"], ["56", "42", "14"], ["69", "64", "29"], ["16", "18", "22"], ["75", "41", "27"], ["13", "23", "87"], ["77", "0", "35"], ["4", "2", "0"], ["20", "21", "21"], ["4", "0", "12"], ["13", "14", "16"], ["1", "99", "45"]
    ],
    "4" : [
        ["10", "0", "5"], ["167", "166", "9"], ["47", "46", "203"], ["10", "2", "100"], ["30", "35", "56"], ["87", "56", "42"], ["77", "203", "60"], ["32", "16", "2"], ["101", "102", "Finns inte"], ["4", "24", "12"], ["33", "50", "185"], ["0", "200", "145"]
    ],
    "5" : [
        ["125", "5", "575"], ["Triangel", "Kvadrat", "Feet 🤤"], ["Ja", "Nej", "Inte alltid"], ["684", "746", "404"], ["24", "12", "567"], ["En böjning", "Ett streck", "Linje mellan två hörn"], ["60", "320", "120"], ["256", "128", "64"], ["983", "1000", "Finns inte"], ["32", "28", "67"], ["Feet 🤤", "Saker", "Matte med figurer och former"], ["-3618.53", "0", "Fråga inte mig?"]
    ],
    "6" : [
        ["33", "23", "222"], ["Kvadrat", "Pentagon", "Pentagram"], ["180", "360", "540"], ["2058", "1962", "1650"], ["20", "12", "789"], ["Multiplikation", "Subtraktion", "Addition"], ["99", "819", "60"], ["1024", "2048", "12345"], ["1000000", "100001", "Finns inte"], ["31", "0", "32"], ["Ett mått", "Längden av en figurs sidor kombinerat", "Annat namn för geometri"], ["25 cm", "25 m", "23 cm"]
    ],
    "7" : [
        ["44", "33", "134"], ["En siffra", "Något vars värde varierar", "Varierande sak"], ["Bokstäver", "Siffror", "Symboler"], ["4558", "8470", "2935"], ["96", "12", "21"], ["Ja", "Nej", "Kanske"], ["106", "107", "108"], ["524288", "1048576", "2097152"], ["Ja", "Nej", "Feet 🤤"], ["67", "89", "90"], ["Hur stor yta en figur har", "Längden av en figurs sidor kombinerat", "Volymen av en kropp"], ["4+4+4", "4*3", "Vad pratar du om?"]
    ],
    "8" : [
        ["-132", "65", "132"], ["När något är lika med något", "En likhet som innehåller en variabel", "Du vet vad det betyder"], ["Olika termer som adderas eller liknande fast har inget lika med tecken", "Det han sa", "Det hon sa"], ["-19", "0", "19"], ["5", "-5", "7"], ["x=5", "x=1", "x=-1"], ["Ja", "Nej", "Vem vet?"], ["524288", "-2097152", "2097152"], ["De kan vara det", "Jag vet inte", "Hur kan något som ska finnas vara mindre än noll"], ["-1", "1", "3"], ["a^2-b^2=c^2", "a^2+b^2=c^2", "a^2*b^2=c^2"], ["A=b+h-2", "A=b*h", "A=b*h/2"]
    ],
    "9" : [
        ["1320", "650", "-1320"], ["Ett namn för ett värde", "Något som tar emot ett värde och ger ut ett annat värde", "Varför så långa svar?"], ["Upphöjda talet ska divideras med sig själv så många gånger det står", "Upphöjda talet ska adderas med sig själv så många gånger det står", "Upphöjda talet ska multipluceras med sig själv så många gånger det står"], ["2", "+-2", "-2"], ["Multiplikation", "Division", "Rotenur"], ["x=-4", "x=4", "x=+-4"], ["Procent", "Hundradel", "Promille"], ["2*20", "2^20", "20^2"], ["Enkelt sätt att skriva tal på", "Svårt sätt att skriva stora tal", "Enkelt sätt att skriva stora tal"], ["Ja", "Nej", "Vad är det för pil?"], ["Det går", "Vilket tal gånger sig själv blir negativt", "Matten är för ung"], ["Det tal som återkommer oftast inom en viss data", "Ungefärliga värdet av alla tal", "Sista gjora alternativet"]
    ],
}



// Save_difficulty
// Funktionen för knappen som ska spara vilken svårhetsgrad man val
function save_difficulty(){
    // Man tar alla inputs och loppar igenom dem för att sedan se vilken som man hade valt
    let radios = document.getElementsByTagName("input")
    for(let i = 0; i < radios.length; i++){
        if(radios[i].checked){
            // Om den hittas så skrivs svårhetsgraden till localstorage och ändrar vilken sida man är på
            localStorage.setItem("difficulty", radios[i].value)
            window.location.href = "quiz.html"
        }
    }
}

// Här sparar man svårhetsgraden i variabeln level
level = localStorage.getItem("difficulty")



// Window onload
// När sidan lodas sker detta. Innehåller endast saker som är relevant för starten och quizet
window.onload = function(){
    // Sker endast om man är å start sidan
    if(window.location.pathname == "/Quiz-hemsida/index.html"){
        // Ser till att uppdaterar de senaste resultaten man fick
        let prev = document.getElementById("previous_result")
        prev.innerHTML = localStorage.getItem("last result")
    }
    else if(window.location.pathname == "/Quiz-hemsida/quiz.html"){
        // Det slumpar fram 10 olika tal som ska använads för att få fram frågorna, svaren och alternative till de olika html elemenen
        while(questions.length != 10){       
            let random_nummber = Math.floor(Math.random() * 12)
            if(questions.includes(random_nummber))
                random_nummber = Math.floor(Math.random() * 12)
            else
                // Här sparas de i en array
                questions.push(random_nummber)
        }
        // Här uppdateras vilken nivå man valt och de första frågorna samt alternativen
        document.getElementById("mathlevel").innerHTML = "Matte test nivå " + level
        document.getElementById("question").innerHTML = math_questions[level][questions[0]]
        for(let i = 0; i < options.length; i++){
            options[i].innerHTML = math_options[level][questions[0]][i]
        }
    }
}




// Confirm choice
// Funktionen som ändrar färgen på de valet man klickat på
function confirm_choice(item){
    // Den går igenom alla alternativ som inte är den man klickade på och resetar dem till sitt ursprung
    for(let i = 0; i < options.length; i++){
        if(options[i] !== item)
            options[i].classList.remove("activeoption")      
    }
    // Detta gör att valets backgrunds färg ändras
    item.classList.add("activeoption")
    // Här läggs till svaret eller ändrar det som redan fanns på den frågan 
    for(let i = 0; i < options.length; i++){
        if(options[i].classList.contains("activeoption"))
            answers.splice(position, 1, options[i].innerHTML)
    }
}



// next question
// Funktionen som gör att man kan gå vidare till nåsta fråga
function next_question(){
    // Först ökar den värdet på progress baren
    document.getElementById("progress").value++
    // Om positionen (man är på fråga 10) är tillräckligt hög så avslutas provet
    if(position >= 9){
        // Gör så att diven med test resultatet visas
        document.getElementById("testresult").style.display = "block"
        // Här nedanför räknar man ihop poängen (score) man fick
        let score = 0
        for(let i = 0; i < 10; i++){
            if(math_answers[level][questions[i]] == answers[i])
                score++
        }
        // Scoren skapar en variabel som läggs till local storage (så man kan visa det som senaste resultat) och uppdaterar texten på
        // resultat diven
        let end_result = score + "/10 rätt"
        localStorage.setItem("last result", end_result)
        document.getElementById("result").innerHTML = end_result
        // uppdaterar uppmuntran texten beroende på vad man fick för poäng
        if(score <= 4)
            document.getElementById("encouragement").innerHTML = "Det är tanken som räknas"
        else if(score >= 7)
            document.getElementById("encouragement").innerHTML = "Utmärkt jobbat!"
        // return avslutar funktionen
        return
    }
    
    // Om positionen är inte tillräckligt hög (man är inte på fårga 10 än) så sker detta
    // positionen ökar med ett
    position++
    // Man uppdaterar frågan
    document.getElementById("question").innerHTML = math_questions[level][questions[position]]
    // Här går man igenom varje alternativ
    for(let i = 0; i < options.length; i++){
        // Tar bort det tidigar evalet man gjort (ser till att det inte hänger med till nästa fråga)
        options[i].classList.remove("activeoption")
        // Uppdaterar de olika alternativen
        options[i].innerHTML = math_options[level][questions[position]][i]
        // Uppdaterar vilken fråga man är på
        document.getElementById("whichquestion").innerHTML = "Fråga " + (position + 1)
        // Om man redan varit här innan (man har gått bakåt) så ska det valet man gjorde bli grönt
        if(answers[position] == options[i].innerHTML)
            options[i].classList.add("activeoption")
    }
    
    // Om positionen är 9 (det ska bli fråga 10) så uppdateras knappen av vissa att man avslutar provet om man fortsätter vidare
    if(position >= 9)
        document.getElementById("next").innerHTML = "Slutför prov"
}
    

// previous question
// Funktionen som gör att man kan gå tillbaka till tidigare funktioner
function previous_question(){
    // Funktionen gör inget om man är på första frågan
    if(position > 0){
        // Sänker positionen med ett steg
        position--
        // Minskar värdet i progress baren
        document.getElementById("progress").value--
        // If satsen ser till om man kom till sista frågan att nästa knappen inte står slutför prov även om man gått tillbaka
        if(position <= 10)
            document.getElementById("next").innerHTML = "Nästa"

        // Ändrar frågan till det den var vid denna platsen
        document.getElementById("question").innerHTML = math_questions[level][questions[position]]
        // Ändrar texten på alternativen och vilken fråga man är på
        for(let i = 0; i < options.length; i++){
            options[i].innerHTML = math_options[level][questions[position]][i]
            document.getElementById("whichquestion").innerHTML = "Fråga " + (position + 1)
        }
        
        // Tar fram det valet man gjorde på den här frågan
        let last_answer = answers[position]
        // Ser till att highlighta det valet man gjorde när man var på denna frågan förut
        for(let i = 0; i < options.length; i++){
            options[i].classList.remove("activeoption")
            if(last_answer == options[i].innerHTML)
                options[i].classList.add("activeoption")
        }
    }
}



// choose_diffuculty
// Funktionen som visar synligheten för formuläret som innehåller alla de olika alternativen för svårhetsgraden
function choose_difficulty(){
    // Lägger till klassen show till elementet som ändrar dess display från none till block
    difficulties.classList.toggle("show")
}

// close dropdown
// Funktionen som gör att dropdownen med alla svårhetsgraderna stängs om man klickar utanför rutan
function close_dropdown(){
    // Kollar om det man klickade på inte är knappen som tar fram svårhetsgraderna så ska den ta bort dropdown rutan
    if(!level_selector.contains(event.target))
        difficulties.classList.remove("show")
}


    
// Om man klickar på hemsidan så körs funktionen close_dropdown som stänger dropdown rutan
document.addEventListener("click", close_dropdown)




// countdown
// Timer funktionen som räknare ner tiden man har på sig att göra provet
function countdown(){
    // Om sekundrarna är noll stopas funktionen så att det inte blir negativt
    if(seconds <= 0)
        return
    // Om funktionen körs så minskas först sekundrarna med ett
    seconds--
    // Uppdaterar timern
    document.getElementById("timer").innerHTML = ("Tid: " + minute + ":" + seconds)
    // Om tiden är slut (0 minutrar och 0 sekundrar) så visas en ruta att tiden tog slut
    if(minute <= 0 && seconds <= 0){
        // Visar rutan
        document.getElementById("testresult").style.display = "block"
        // Ändrar backgrunden på rutan till röd (vanligtvis är den typ tunnt grön. Den färgen resultat rutan har när man slutför testet)
        document.getElementById("testresult").style.background = "red"
        // Sparar det resultatet man fick
        let end_result = "Tiden tog slut"
        // Sparar det på localstorage
        localStorage.setItem("last result", end_result)
        // Uppdaterar texten i rutan om sitt resultat
        document.getElementById("result").innerHTML = end_result
        // Uppdaterar titeln i rutan om sitt resultat
        document.getElementById("resulttitle").innerHTML = "Misslyckades"
        // Uppdaterar texten som säger lite uppmuntran
        document.getElementById("encouragement").innerHTML = "Försök igen, fast snabbare"
    }
    // Om en minut gått (60 sekundrar) så minskar minuterna med 1 och sekundrarna återställs
    else if(seconds <= 0){
        seconds = 60
        minute--
    }
}



// Nedräknaren
// SetInterval anropar funktionen som räknar ned timern fast gör det bara varje sekund (1000 milliskeunder)
// Sker endast om man gör testet. Annars kommer felmeddelande i consolen hela tiden
if(window.location.pathname == "/Quiz-hemsida/quiz.html")
    setInterval(countdown, 1000)