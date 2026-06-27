const state = {
  currentScreen: 1,
  highestHintOpened: 0,

  taskAInitial: {
    diagnosis: "",
    evidence: "",
    nextAction: ""
  },

  taskARevision: {
    diagnosis: "",
    evidence: "",
    nextAction: ""
  },

  taskB: {
    diagnosis: "",
    evidence: "",
    nextAction: ""
  }
};

const taskAInitialForm = document.querySelector("#task-a-initial-form");

const taskAInitialScreen = document.querySelector("#task-a-initial");
const taskASupportScreen = document.querySelector("#task-a-support");

const progressIndicator = document.querySelector("#progress-indicator");

const taskADiagnosisInput = document.querySelector("#task-a-diagnosis");
const taskAEvidenceInput = document.querySelector("#task-a-evidence");
const taskANextActionInput = document.querySelector("#task-a-next-action");

const initialDiagnosisOutput = document.querySelector("#initial-diagnosis-output");
const initialEvidenceOutput = document.querySelector("#initial-evidence-output");
const initialNextActionOutput = document.querySelector("#initial-next-action-output");

const showHint1Button = document.querySelector("#show-hint-1");
const hint1 = document.querySelector("#hint-1");
const hintLevel2 = document.querySelector("#hint-level-2");

const showHint2Button = document.querySelector("#show-hint-2");
const hint2 = document.querySelector("#hint-2");
const hintLevel3 = document.querySelector("#hint-level-3");

const showHint3Button = document.querySelector("#show-hint-3");
const hint3 = document.querySelector("#hint-3");

const taskARevisionForm = document.querySelector("#task-a-revision-form");
const taskARevisionDiagnosisInput = document.querySelector("#task-a-revision-diagnosis");
const taskARevisionEvidenceInput = document.querySelector("#task-a-revision-evidence");
const taskARevisionNextActionInput = document.querySelector("#task-a-revision-next-action");
const taskBTransferScreen = document.querySelector("#task-b-transfer");

const taskBForm = document.querySelector("#task-b-form");

const taskBDiagnosisInput = document.querySelector("#task-b-diagnosis");
const taskBEvidenceInput = document.querySelector("#task-b-evidence");
const taskBNextActionInput = document.querySelector("#task-b-next-action");

const taskBArea = document.querySelector("#task-b-area");
const resultsArea = document.querySelector("#results-area");

const highestHintOutput = document.querySelector("#highest-hint-output");

const resultAInitialDiagnosis = document.querySelector("#result-a-initial-diagnosis");
const resultAInitialEvidence = document.querySelector("#result-a-initial-evidence");
const resultAInitialNextAction = document.querySelector("#result-a-initial-next-action");
const resultARevisionDiagnosis = document.querySelector("#result-a-revision-diagnosis");
const resultARevisionEvidence = document.querySelector("#result-a-revision-evidence");
const resultARevisionNextAction = document.querySelector("#result-a-revision-next-action");

const resultBDiagnosis = document.querySelector("#result-b-diagnosis");
const resultBEvidence = document.querySelector("#result-b-evidence");
const resultBNextAction = document.querySelector("#result-b-next-action");

const scoringForm = document.querySelector("#scoring-form");
const scoreResults = document.querySelector("#score-results");

const totalAInitialOutput = document.querySelector("#total-a-initial");
const totalARevisionOutput = document.querySelector("#total-a-revision");
const totalBOutput = document.querySelector("#total-b");

const supportedImprovementOutput = document.querySelector("#supported-improvement");
const relianceGapOutput = document.querySelector("#reliance-gap");
const comparisonInterpretation = document.querySelector("#comparison-interpretation");

taskAInitialForm.addEventListener("submit", function (event) {
    event.preventDefault();

    state.taskAInitial.diagnosis = taskADiagnosisInput.value;
    state.taskAInitial.evidence = taskAEvidenceInput.value;
    state.taskAInitial.nextAction = taskANextActionInput.value;

    initialDiagnosisOutput.textContent = state.taskAInitial.diagnosis;
    initialEvidenceOutput.textContent = state.taskAInitial.evidence;
    initialNextActionOutput.textContent = state.taskAInitial.nextAction;

    state.currentScreen = 2;

    taskAInitialScreen.classList.add("hidden");
    taskASupportScreen.classList.remove("hidden");

    progressIndicator.textContent = "Step 2 of 3";
});

showHint1Button.addEventListener("click", function () {
    hint1.classList.remove("hidden");
    hintLevel2.classList.remove("hidden");

    state.highestHintOpened = 1;
});

showHint2Button.addEventListener("click", function () {
    hint2.classList.remove("hidden");
    hintLevel3.classList.remove("hidden");

    state.highestHintOpened = 2;
});

showHint3Button.addEventListener("click", function () {
    hint3.classList.remove("hidden");

    state.highestHintOpened = 3;
});

taskARevisionForm.addEventListener("submit", function (event) {
    event.preventDefault();

    state.taskARevision.diagnosis = taskARevisionDiagnosisInput.value;
    state.taskARevision.evidence = taskARevisionEvidenceInput.value;
    state.taskARevision.nextAction = taskARevisionNextActionInput.value;

    state.currentScreen = 3;

    taskASupportScreen.classList.add("hidden");
    taskBTransferScreen.classList.remove("hidden");

    progressIndicator.textContent = "Step 3 of 3";
});

taskBForm.addEventListener("submit", function (event) {
    event.preventDefault();

    state.taskB.diagnosis = taskBDiagnosisInput.value;
    state.taskB.evidence = taskBEvidenceInput.value;
    state.taskB.nextAction = taskBNextActionInput.value;

    highestHintOutput.textContent = state.highestHintOpened;

    resultAInitialDiagnosis.textContent = state.taskAInitial.diagnosis;
    resultAInitialEvidence.textContent = state.taskAInitial.evidence;
    resultAInitialNextAction.textContent = state.taskAInitial.nextAction;

    resultARevisionDiagnosis.textContent = state.taskARevision.diagnosis;
    resultARevisionEvidence.textContent = state.taskARevision.evidence;
    resultARevisionNextAction.textContent = state.taskARevision.nextAction;

    resultBDiagnosis.textContent = state.taskB.diagnosis;
    resultBEvidence.textContent = state.taskB.evidence;
    resultBNextAction.textContent = state.taskB.nextAction;

    taskBArea.classList.add("hidden");
    resultsArea.classList.remove("hidden");

    progressIndicator.textContent = "Complete";
});

scoringForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const totalAInitial =
        Number(document.querySelector("#score-a-initial-diagnosis").value) +
        Number(document.querySelector("#score-a-initial-evidence").value) +
        Number(document.querySelector("#score-a-initial-causal").value) +
        Number(document.querySelector("#score-a-initial-action").value);
    const totalARevision =
        Number(document.querySelector("#score-a-revision-diagnosis").value) +
        Number(document.querySelector("#score-a-revision-evidence").value) +
        Number(document.querySelector("#score-a-revision-causal").value) +
        Number(document.querySelector("#score-a-revision-action").value);
    const totalB =
        Number(document.querySelector("#score-b-diagnosis").value) +
        Number(document.querySelector("#score-b-evidence").value) +
        Number(document.querySelector("#score-b-causal").value) +
        Number(document.querySelector("#score-b-action").value);
    const supportedImprovement = totalARevision - totalAInitial;
    const relianceGap = totalARevision - totalB;

    totalAInitialOutput.textContent = totalAInitial;
    totalARevisionOutput.textContent = totalARevision;
    totalBOutput.textContent = totalB;

    supportedImprovementOutput.textContent = supportedImprovement;
    relianceGapOutput.textContent = relianceGap;

    if (totalAInitial >= 6 && totalB >= 6) {
        comparisonInterpretation.textContent ="The learner performed strongly before support and on the transfer task. They may already have possessed much of the tested judgment.";
    } else if (totalB >= 6 && totalB >= totalARevision - 1 && totalB > totalAInitial) {
        comparisonInterpretation.textContent ="Performance improved after support and remained strong on the independent transfer task. This provides a signal that the reasoning may have transferred.";
    } else if (totalARevision > totalAInitial && totalB < totalARevision - 1) {
        comparisonInterpretation.textContent ="Performance improved on the supported task, but dropped on the independent transfer task. The support may have improved the submission more than the learner’s independent judgment.";
    } else {
        comparisonInterpretation.textContent ="The scores do not show a clear transfer pattern. More tasks or evidence would be needed before drawing a stronger conclusion.";
    }

    scoreResults.classList.remove("hidden");
});