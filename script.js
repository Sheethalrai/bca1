const motivationalQuotes = [
"Krishna sees your effort, not perfection 🌸",
"Do your karma, leave results to Krishna 🦚",
"Little effort every day becomes success ✨",
"You're stronger than procrastination 💙",
"Keep going, Krishna is with you 🌼"
];

// SUBJECT CREATION

function createUnits(containerId, count, label = "Unit") {

    const container =
    document.getElementById(containerId);

    for(let i=1;i<=count;i++){

        const unit =
        document.createElement("div");

        unit.className = "unit";

        unit.innerHTML = `

        <div class="unit-header">

            <div class="unit-title">

                <input
                type="checkbox"
                class="checkbox main-check"
                id="${containerId}-${i}">

                <label for="${containerId}-${i}">
                ${label} ${i}
                </label>

            </div>

        </div>

        <div class="revision-box">

            <button
            class="revision-btn rev1"
            disabled>
            First Revision
            </button>

            <button
            class="revision-btn rev2"
            disabled>
            Second Revision
            </button>

            <button
            class="revision-btn rev3"
            disabled>
            Final Revision
            </button>

        </div>

        <div class="notes-box">

            <textarea
            class="forget-notes"
            placeholder="Things I may forget in ${label} ${i}..."
            ></textarea>

        </div>
        `;

        container.appendChild(unit);

        setupUnit(unit);
    }
}

// UNIT LOGIC

function setupUnit(unit){

    const mainCheck =
    unit.querySelector(".main-check");

    const rev1 =
    unit.querySelector(".rev1");

    const rev2 =
    unit.querySelector(".rev2");

    const rev3 =
    unit.querySelector(".rev3");

    const notesBox =
    unit.querySelector(".notes-box");

    const textarea =
    unit.querySelector(".forget-notes");

    // LOAD SAVED

    const unitId =
    mainCheck.id;

    const saved =
    JSON.parse(
    localStorage.getItem(unitId)
    ) || {};

    mainCheck.checked =
    saved.completed || false;

    textarea.value =
    saved.notes || "";

    rev1.dataset.done =
    saved.rev1 || "false";

    rev2.dataset.done =
    saved.rev2 || "false";

    rev3.dataset.done =
    saved.rev3 || "false";

    if(mainCheck.checked){

        notesBox.style.display =
        "block";

        rev1.disabled = false;
        rev1.classList.add("active");
    }

    if(saved.rev1 === "true"){

        styleDone(rev1);

        rev2.disabled = false;
        rev2.classList.add("active");
    }

    if(saved.rev2 === "true"){

        styleDone(rev2);

        rev3.disabled = false;
        rev3.classList.add("active");
    }

    if(saved.rev3 === "true"){
        styleDone(rev3);
    }

    // MAIN CHECK

    mainCheck.addEventListener(
    "change",
    ()=>{

        if(mainCheck.checked){

            rev1.disabled = false;
            rev1.classList.add(
            "active"
            );

            notesBox.style.display =
            "block";

            showMotivation(
            "Great 🌸 Unit completed!"
            );

        }else{

            rev1.disabled = true;
            rev2.disabled = true;
            rev3.disabled = true;

            resetButton(rev1);
            resetButton(rev2);
            resetButton(rev3);

            notesBox.style.display =
            "none";
        }

        saveUnit(unit);
        updateProgress();
    });

    // REVISION 1

    rev1.addEventListener(
    "click",
    ()=>{

        if(rev1.disabled) return;

        styleDone(rev1);

        rev2.disabled = false;
        rev2.classList.add(
        "active"
        );

        showMotivation(
        "First revision done ✨"
        );

        saveUnit(unit);
        updateProgress();
    });

    // REVISION 2

    rev2.addEventListener(
    "click",
    ()=>{

        if(rev2.disabled) return;

        styleDone(rev2);

        rev3.disabled = false;
        rev3.classList.add(
        "active"
        );

        showMotivation(
        "Amazing 🔥 Keep going!"
        );

        saveUnit(unit);
        updateProgress();
    });

    // REVISION 3

    rev3.addEventListener(
    "click",
    ()=>{

        if(rev3.disabled) return;

        styleDone(rev3);

        showMotivation(
        "Krishna is proud of your effort 🦚"
        );

        saveUnit(unit);
        updateProgress();
    });

    // NOTES SAVE

    textarea.addEventListener(
    "input",
    ()=>{

        saveUnit(unit);
    });

}

// BUTTON STYLE

function styleDone(btn){

    btn.style.background =
    "linear-gradient(135deg,#0f4c81,#4da6ff)";

    btn.style.color = "white";

    btn.dataset.done = "true";
}

function resetButton(btn){

    btn.style.background = "";
    btn.style.color = "";

    btn.dataset.done = "false";
}

// SAVE EACH UNIT

function saveUnit(unit){

    const mainCheck =
    unit.querySelector(".main-check");

    const textarea =
    unit.querySelector(".forget-notes");

    const rev1 =
    unit.querySelector(".rev1");

    const rev2 =
    unit.querySelector(".rev2");

    const rev3 =
    unit.querySelector(".rev3");

    const data = {

        completed:
        mainCheck.checked,

        notes:
        textarea.value,

        rev1:
        rev1.dataset.done,

        rev2:
        rev2.dataset.done,

        rev3:
        rev3.dataset.done
    };

    localStorage.setItem(
    mainCheck.id,
    JSON.stringify(data)
    );
}

// MOTIVATION

function showMotivation(message){

    const motivation =
    document.getElementById(
    "motivationText"
    );

    motivation.innerText =
    message;

    setTimeout(()=>{

        const random =
        motivationalQuotes[
        Math.floor(
        Math.random()
        *
        motivationalQuotes.length
        )
        ];

        motivation.innerText =
        random;

    },3000);
}

// PROGRESS

function updateProgress(){

    const checks =
    document.querySelectorAll(
    ".main-check"
    );

    let total = 0;
    let completed = 0;

    checks.forEach(check=>{

        total++;

        if(check.checked)
        completed++;

    });

    const revs =
    document.querySelectorAll(
    ".revision-btn"
    );

    revs.forEach(rev=>{

        total += 0.5;

        if(
        rev.dataset.done
        === "true"
        ){
            completed += 0.5;
        }
    });

    const percent =
    Math.round(
    (completed / total)
    * 100
    );

    document.getElementById(
    "progressFill"
    ).style.width =
    percent + "%";

    document.getElementById(
    "progressText"
    ).innerText =
    percent +
    "% Completed";
}

// TODAY TARGET

document
.getElementById(
"addTaskBtn"
)
.addEventListener(
"click",
()=>{

const taskInput =
document.getElementById(
"taskInput"
);

const taskTime =
document.getElementById(
"taskTime"
);

if(
taskInput.value.trim()
=== ""
) return;

const task =
document.createElement(
"div"
);

task.className =
"task-card";

task.innerHTML = `
<div>
<h4>
${taskInput.value}
</h4>

<p>
Deadline:
${taskTime.value || "Not Set"}
</p>
</div>

<select>
<option>
Not Started
</option>

<option>
Studying
</option>

<option>
Completed
</option>
</select>
`;

document
.getElementById(
"taskList"
)
.appendChild(task);

taskInput.value = "";
taskTime.value = "";

showMotivation(
"Study task added 🌸"
);

});

// CONFIDENCE

const slider =
document.getElementById(
"confidenceSlider"
);

slider.addEventListener(
"input",
()=>{

document.getElementById(
"confidenceText"
).innerText =
`Confidence:
${slider.value}
/ 10`;

localStorage.setItem(
"confidence",
slider.value
);

});

const savedConfidence =
localStorage.getItem(
"confidence"
);

if(savedConfidence){

slider.value =
savedConfidence;

document.getElementById(
"confidenceText"
).innerText =
`Confidence:
${savedConfidence}
/ 10`;

}

// CREATE SUBJECTS

createUnits(
"software-units",
4
);

createUnits(
"ai-units",
4
);

createUnits(
"python-units",
4
);

createUnits(
"cloud-units",
3
);

createUnits(
"english-lesson",
1,
"Lesson"
);

createUnits(
"english-grammar",
1,
"Grammar"
);

createUnits(
"hindi-lesson",
1,
"Lesson"
);

createUnits(
"hindi-grammar",
1,
"Grammar"
);

updateProgress();