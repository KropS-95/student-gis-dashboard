function showGreeting() {
    let nameInput = document.getElementById("studentName");
    let greetingMessage = document.getElementById("greetingMessage");
    let name = nameInput.value.trim();

    if (name === "") {
        greetingMessage.innerText = "Моля, въведете име";
    } else {
        greetingMessage.innerText = "Здравей, " + name;
    }
}

function showPanel() {
    let panel = document.getElementById("gisPanel");
    panel.classList.remove("hidden");
}

function hidePanel() {
    let panel = document.getElementById("gisPanel");
    panel.classList.add("hidden");
}

function changeLayer() {
    let layerInfo = document.getElementById("layerInfo");

    if (layerInfo.innerText === "Слой: Градове") {
        layerInfo.innerText = "Слой: Реки";
    } else if (layerInfo.innerText === "Слой: Реки") {
        layerInfo.innerText = "Слой: Пътища";
    } else if (layerInfo.innerText === "Слой: Пътища") {
        layerInfo.innerText = "Слой: Земеползване";
    } else {
        layerInfo.innerText = "Слой: Градове";
    }
}

function changeScale() {
    let scaleInfo = document.getElementById("scaleInfo");

    if (scaleInfo.innerText === "Мащаб: 1:50000") {
        scaleInfo.innerText = "Мащаб: 1:25000";
    } else if (scaleInfo.innerText === "Мащаб: 1:25000") {
        scaleInfo.innerText = "Мащаб: 1:10000";
    } else {
        scaleInfo.innerText = "Мащаб: 1:50000";
    }
}

function resetPanel() {
    let layerInfo = document.getElementById("layerInfo");
    let scaleInfo = document.getElementById("scaleInfo");

    layerInfo.innerText = "Слой: Градове";
    scaleInfo.innerText = "Мащаб: 1:50000";
}
