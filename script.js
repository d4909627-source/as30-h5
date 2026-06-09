function showPage(num){

    let current = document.querySelector(".page.active");

    if(current){
        current.classList.remove("active");
    }

    let target = document.getElementById("page" + num);

    if(target){
        target.classList.add("active");
    }

    if(num === 7){
        startScan();
    }

    if(num === 9){
        initHold();
    }

    if(num === 10){

        setTimeout(function(){

            showResult();

        },2500);

    }

}

function saveName(){

    let name = document.getElementById("nickname").value;

    if(name === ""){
        name = "快乐达人";
    }

    localStorage.setItem("userName", name);

    showPage(3);

}

function startScan(){

    let value = 0;

    let scanText = document.getElementById("scanText");

    if(!scanText) return;

    let timer = setInterval(function(){

        value += 5;

        scanText.innerHTML = value + "%";

        if(value >= 100){

            clearInterval(timer);

            setTimeout(function(){

                showPage(8);

            },800);

        }

    },100);

}

function initHold(){

    let btn = document.getElementById("holdButton");

    if(!btn){
        return;
    }

    let timer = null;

    function startHold(){

        clearTimeout(timer);

        timer = setTimeout(function(){

            showPage(10);

        },3000);

    }

    function cancelHold(){

        clearTimeout(timer);

    }

    btn.onmousedown = startHold;
    btn.onmouseup = cancelHold;
    btn.onmouseleave = cancelHold;

    btn.ontouchstart = startHold;
    btn.ontouchend = cancelHold;
    btn.ontouchcancel = cancelHold;

}

function showResult(){

    showPage(11);

    let name = localStorage.getItem("userName");

    if(!name){
        name = "快乐达人";
    }

    let resultName = document.getElementById("resultName");
    let resultHappy = document.getElementById("resultHappy");
    let resultChild = document.getElementById("resultChild");
    let resultEnergy = document.getElementById("resultEnergy");

    if(resultName){
        resultName.innerHTML = "快乐代号：" + name;
    }

    if(resultHappy){
        resultHappy.innerHTML =
            "快乐浓度：" + random(88,100) + "%";
    }

    if(resultChild){
        resultChild.innerHTML =
            "童心指数：" + random(85,100) + "%";
    }

    if(resultEnergy){
        resultEnergy.innerHTML =
            "酸甜能量：" + random(90,100) + "%";
    }

}

function random(min,max){

    return Math.floor(
        Math.random() * (max - min + 1)
    ) + min;

}
function startProject(){

    let bgm = document.getElementById("bgm");

    if(bgm){

        bgm.play().catch(function(){});

    }

    showPage(2);

}
document.addEventListener("DOMContentLoaded",function(){

    let btn = document.getElementById("musicBtn");

    if(!btn) return;

    btn.onclick = function(){

        let bgm = document.getElementById("bgm");

        if(bgm.paused){

            bgm.play();

            btn.innerHTML = "🎵";

        }else{

            bgm.pause();

            btn.innerHTML = "🔇";

        }

    };

});