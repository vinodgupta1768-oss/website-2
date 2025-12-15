const home = document.getElementById("home");
const basicCalc = document.getElementById("basicCalc");
const sciCalc = document.getElementById("sciCalc");

/* OPEN CALCULATORS */
document.getElementById("openBasic").onclick = () => {
    home.style.display = "none";
    basicCalc.classList.remove("hidden");
};

document.getElementById("openScientific").onclick = () => {
    home.style.display = "none";
    sciCalc.classList.remove("hidden");
};

/* BACK TO HOME */
document.querySelectorAll(".back-btn").forEach(btn => {
    btn.onclick = () => {
        basicCalc.classList.add("hidden");
        sciCalc.classList.add("hidden");
        home.style.display = "flex";
    };
});

/* THEME TOGGLE */
document.getElementById("themeToggle").onclick = () => {
    document.body.classList.toggle("dark");
    document.body.classList.toggle("light");
};

/* CALCULATOR LOGIC (FIXED) */
function setupCalc(calcId, displayId) {
    const calc = document.getElementById(calcId);
    const display = document.getElementById(displayId);

    /* IMPORTANT FIX:
       Only buttons inside .buttons */
    calc.querySelectorAll(".buttons button").forEach(btn => {
        btn.onclick = () => {
            const v = btn.textContent;

            if (v === "AC") {
                display.value = "";
            }
            else if (v === "DEL") {
                display.value = display.value.slice(0, -1);
            }
            else if (v === "=") {
                try {
                    display.value = eval(
                        display.value
                            .replace(/×/g, "*")
                            .replace(/÷/g, "/")
                            .replace(/−/g, "-")
                            .replace(/\^/g, "**")
                    );
                } catch {
                    display.value = "Error";
                }
            }
            else if (["sin", "cos", "tan"].includes(v)) {
                const deg = parseFloat(display.value) || 0;
                const rad = deg * Math.PI / 180;
                display.value =
                    v === "sin" ? Math.sin(rad) :
                    v === "cos" ? Math.cos(rad) :
                    Math.tan(rad);
            }
            else if (v === "log") {
                display.value = Math.log10(parseFloat(display.value));
            }
            else if (v === "√") {
                display.value = Math.sqrt(parseFloat(display.value));
            }
            else {
                display.value += v;
            }
        };
    });
}

setupCalc("basicCalc", "basicDisplay");
setupCalc("sciCalc", "sciDisplay");
