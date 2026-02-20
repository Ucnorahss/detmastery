let sections = document.querySelectorAll(".section");
let current = 0;

// TIMER (45 mins)
let totalTime = 45 * 60;
let timer = setInterval(function(){
    let min = Math.floor(totalTime / 60);
    let sec = totalTime % 60;
    document.getElementById("time").innerHTML =
        min + ":" + (sec < 10 ? "0" : "") + sec;
    totalTime--;

    if(totalTime < 0){
        clearInterval(timer);
        submitTest();
    }
},1000);

function nextSection(){
    sections[current].classList.remove("active");
    current++;
    if(current < sections.length){
        sections[current].classList.add("active");
    }
}

function submitTest(){
    let score = 0;
    let total = 4;

    // Read and Select
    let correctWords = ["apple","table","chair"];
    let selected = Array.from(document.querySelectorAll("input[type=checkbox]:checked"))
        .map(el => el.value);

    if(JSON.stringify(selected.sort()) === JSON.stringify(correctWords.sort())){
        score++;
    }

    // Fill in blank
    let fill = document.getElementById("fillBlank").value.toLowerCase();
    if(fill.includes("had arrived")) score++;

    // Reading
    let reading = document.querySelector("input[name='reading']:checked");
    if(reading && reading.value === "b") score++;

    // Writing scoring logic
    let writing = document.getElementById("writing").value.trim();
    let words = writing.split(/\s+/).length;

    if(words >= 80 && (writing.includes("because") || writing.includes("however"))){
        score++;
    }

    let percentage = (score / total) * 100;

    let band;
    if(percentage >= 90) band = "130 - 150 (Advanced)";
    else if(percentage >= 75) band = "115 - 125 (Upper-Intermediate)";
    else if(percentage >= 60) band = "95 - 110 (Intermediate)";
    else band = "70 - 90 (Basic)";

    document.getElementById("section-container").style.display = "none";
    document.getElementById("result").innerHTML =
        "Your Score: " + score + "/" + total +
        "<br>Estimated DET Band: " + band;
}
