let currentSem = null;

document.getElementById('isHonors').addEventListener('change', function () {
    const batchYear = document.getElementById('batchYear').value;
    if (batchYear && currentSem !== null) {
        showSubjects(currentSem, batchYear, true);
    }
});

document.getElementById('isAptitude').addEventListener('change', function () {
    document.getElementById('aptitudeNote').classList.toggle('hidden', !this.checked);
    const batchYear = document.getElementById('batchYear').value;
    if (batchYear && currentSem === 6) {
        showSubjects(currentSem, batchYear, true);
    }
});

document.getElementById('batchYear').addEventListener('change', function () {
    const batchValue = this.value;
    const semButtons = document.querySelectorAll('#sem1, #sem2, #sem3, #sem4, #sem5, #sem6');

    if (batchValue) {
        // Enable all semester buttons
        semButtons.forEach(button => {
            button.disabled = false;
            button.style.opacity = '1';
            button.style.cursor = 'pointer';
        });
    } else {
        // Disable all semester buttons
        semButtons.forEach(button => {
            button.disabled = true;
            button.style.opacity = '0.5';
            button.style.cursor = 'not-allowed';
        });
    }
});


function checkBatchAndShowSubjects(sem) {
    const batchYear = document.getElementById('batchYear').value;
    if (!batchYear) {
        notify('Please select your batch first!');
        return;
    }
    showSubjects(sem, batchYear);
}

document.getElementById('sem1').addEventListener('click', function () {
    checkBatchAndShowSubjects(1);
});

document.getElementById('sem2').addEventListener('click', function () {
    checkBatchAndShowSubjects(2);
});

document.getElementById('sem3').addEventListener('click', function () {
    checkBatchAndShowSubjects(3);
});

document.getElementById('sem4').addEventListener('click', function () {
    checkBatchAndShowSubjects(4);
});

document.getElementById('sem5').addEventListener('click', function () {
    checkBatchAndShowSubjects(5);
});

document.getElementById('sem6').addEventListener('click', function () {
    checkBatchAndShowSubjects(6);
});

function showSubjects(sem, batchYear, keepGrades = false) {
    const subjectsContainer = document.getElementById('subjectsContainer');
    // When a switch re-renders the same semester, remember the grades already chosen.
    const kept = {};
    if (keepGrades) subjectsContainer.querySelectorAll('select').forEach(s => { kept[s.dataset.name] = s.value; });
    subjectsContainer.innerHTML = '';
    document.getElementById('gpaResult').classList.add('hidden'); // credits may have changed

    const sem1Subjects = [
        { name: 'Engineering Graphics', credits: 4 },
        { name: 'Matrix and Calculus', credits: 4 },
        { name: 'Physics for Information Science', credits: 3 },
        { name: 'Engineering Fundamentals Laboratory', credits: 1 },
        { name: 'Physics Laboratory', credits: 1 },
        { name: 'Heritage of Tamil', credits: 1 },
        { name: 'Problem Solving and C programming Laboratory', credits: 1 },
        { name: 'English for Technical Communication', credits: 2 },
        { name: 'Problem Solving and C programming', credits: 3 },
    ];

    const sem2Subjects = [
        { name: 'Digital Electronics', credits: 3 },
        { name: 'Applied Chemistry for Engineers', credits: 3 },
        { name: 'Applied Chemistry Laboratory', credits: 1 },
        { name: 'Communication Skills for Professionals (Integrated Course)', credits: 1.5 },
        { name: 'Tamils and Technology', credits: 1 },
        { name: 'Programming Fundamentals using Python', credits: 3 },
        { name: 'Programming Fundamentals using Python Laboratory', credits: 1.5 },
        { name: 'Differential Equations and Complex Analysis', credits: 4 },
    ];
    const sem3Subjects = [
        { name: 'Database system Design', credits: 3 },
        { name: 'Data Structures Laboratory', credits: 1 },
        { name: 'Principles of Operating Systems', credits: 3 },
        { name: 'Data Structures', credits: 3 },
        { name: 'Object Oriented Programming using C++ Laboratory', credits: 1 },
        { name: 'Computer Organization', credits: 3 },
        { name: 'Object Oriented Programming using C++', credits: 3 },
        { name: 'Database system Design Laboratory', credits: 1 },
        { name: 'Probability: Queueing Theory and Numerical Methods', credits: 4 },
    ];

    const sem4Subjects = [
        { name: 'Transforms and Discrete Mathematics', credits: 4 },
        { name: 'Microprocessors and Microcontrollers', credits: 3 },
        { name: 'Computer Networks Laboratory', credits: 1 },
        { name: 'R Programming', credits: 1 },
        { name: 'Microprocessors and Microcontrollers Laboratory', credits: 1 },
        { name: 'Java Programming Laboratory', credits: 1 },
        { name: 'Computer Networks', credits: 3 },
        { name: 'Algorithm Analysis', credits: 3 },
        { name: 'Java Programming', credits: 3 },
        { name: 'Software Engineering Methodology', credits: 3 },
    ];

    const sem5Subjects = [
        { name: 'Software Testing and Automation', credits: 3 },
        { name: 'Reasoning and Aptitude', credits: 1 },
        { name: 'Universal Human Values - II', credits: 3 },
        { name: 'Mongo DB', credits: 1 },
        { name: 'Mobile Applications Design and Development Laboratory', credits: 1 },
        { name: 'Graphics and Multimedia Laboratory', credits: 1 },
        { name: 'Creative Thinking and Innovation', credits: 1 },
        { name: 'Theory of Computation', credits: 4 },
        { name: 'Mobile Applications Design and Development', credits: 3 },
        { name: 'Graphics and Multimedia', credits: 3 },
        { name: 'OPEN ELECTIVE', credits: 3 },
        { name: 'Soft Skills Laboratory', credits: 1 },
    ];

    const sem6Subjects = [
        { name: 'Digital and Mobile Forensics', credits: 3 },
        { name: 'UML Modeling', credits: 1 },
        { name: 'Artificial Intelligence and Machine Learning Laboratory', credits: 1 },
        { name: 'Product Development Project', credits: 4 },
        { name: 'Artificial Intelligence and Machine Learning', credits: 3 },
        { name: 'Principles of Compiler Design', credits: 4 },
        { name: 'OPEN ELECTIVE', credits: 3 },
        { name: 'IoT Design Laboratory', credits: 1 },
        { name: 'IoT Design', credits: 3 },
        { name: 'PROFESSIONAL ELECTIVE', credits: 3 },
        { name: 'Interpersonal Skills Development Laboratory', credits: 1 },
    ];

    let subjects, totalCredits;
    currentSem = sem;
    document.querySelectorAll('.seg').forEach(b => b.setAttribute('aria-pressed', b.id === `sem${sem}`));
    if (sem === 1) {
        subjects = [...sem1Subjects];
        totalCredits = 20;
    } else if (sem === 2) {
        subjects = [...sem2Subjects];
        totalCredits = 18;
    } else if (sem === 3) {
        subjects = [...sem3Subjects];
        totalCredits = 22;
    } else if (sem === 4) {
        subjects = [...sem4Subjects];
        totalCredits = 23;
    } else if (sem === 5) {
        subjects = [...sem5Subjects];
        totalCredits = 25;
        if (document.getElementById('isHonors') && document.getElementById('isHonors').checked) {
            subjects.push({ name: 'Honors 1', credits: 3 });
            subjects.push({ name: 'Honors 2', credits: 3 });
            totalCredits += 6;
        }
    } else if (sem === 6) {
        subjects = [...sem6Subjects];
        totalCredits = 27;
        if (document.getElementById('isHonors') && document.getElementById('isHonors').checked) {
            subjects.push({ name: 'Honors 1', credits: 3 });
            subjects.push({ name: 'Honors 2', credits: 3 });
            totalCredits += 6;
        }
    }

    // Comprehensive Engineering Aptitude: Sem 6 only, 3 credits, only if it is on the grade sheet
    document.getElementById('aptitudeField').classList.toggle('hidden', sem !== 6);
    if (sem === 6 && document.getElementById('isAptitude').checked) {
        subjects.push({ name: 'Comprehensive Engineering Aptitude', credits: 3 });
        totalCredits += 3;
    }

    // Determine which grade options to show based on batch
    let gradeOptions;
    if (batchYear === 'junior') {
        // 2024-28 batch (Freshman) - Has C+ grade
        gradeOptions = `
            <option value="">Select Grade</option>
            <option value="S">S (10 points)</option>
            <option value="A+">A+ (9 points)</option>
            <option value="A">A (8 points)</option>
            <option value="B+">B+ (7 points)</option>
            <option value="B">B (6.5 points)</option>
            <option value="C+">C+ (6 points)</option>
            <option value="C">C (5 points)</option>
            <option value="U">U (0 points)</option>
            <option value="SA">SA (0 points)</option>
            <option value="W">W (0 points)</option>
        `;
    } else {
        // 2023-27 and earlier (Senior) - No C+ grade
        gradeOptions = `
            <option value="">Select Grade</option>
            <option value="O">O (10 points)</option>
            <option value="A+">A+ (9 points)</option>
            <option value="A">A (8 points)</option>
            <option value="B+">B+ (7 points)</option>
            <option value="B">B (6 points)</option>
            <option value="C">C (5 points)</option>
            <option value="U">U (0 points)</option>
            <option value="SA">SA (0 points)</option>
            <option value="W">W (0 points)</option>
        `;
    }

    subjects.forEach((subject, index) => {
        const subjectDiv = document.createElement('div');
        subjectDiv.classList.add('subject');
        subjectDiv.style.setProperty('--i', index);
        subjectDiv.innerHTML = `
            <label for="subject${index}">${subject.name}<span class="credit">${subject.credits} ${subject.credits === 1 ? 'credit' : 'credits'}</span></label>
            <select id="subject${index}" data-credits="${subject.credits}" data-name="${subject.name}" required>
                ${gradeOptions}
            </select>
        `;
        if (kept[subject.name]) subjectDiv.querySelector('select').value = kept[subject.name];
        subjectsContainer.appendChild(subjectDiv);
    });

    document.getElementById('semTitle').innerHTML = `Semester ${sem}<span>${totalCredits} credits</span>`;
    document.getElementById('emptyState').classList.add('hidden');
    document.getElementById('gradeForm').classList.remove('hidden');
    document.getElementById('calculateGPA').classList.remove('hidden');
    document.getElementById('calculateCGPA').classList.remove('hidden');

    document.getElementById('calculateGPA').onclick = function () {
        calculateGPA(totalCredits, batchYear);
    };
}

function calculateGPA(totalCredits, batchYear) {

    let gradePoints;
    if (batchYear === 'junior') {
        // 2024-28 batch (Freshman)
        gradePoints = {
            'S': 10,
            'A+': 9,
            'A': 8,
            'B+': 7,
            'B': 6.5,
            'C+': 6,
            'C': 5,
            'U': 0,
            'SA': 0,
            'W': 0
        };
    } else {
        // 2023-27 and earlier (Senior)
        gradePoints = {
            'O': 10,
            'A+': 9,
            'A': 8,
            'B+': 7,
            'B': 6,
            'C': 5,
            'U': 0,
            'SA': 0,
            'W': 0
        };
    }

    let totalPoints = 0;
    let hasEmptyGrade = false;

    const inputs = document.querySelectorAll('#subjectsContainer select');
    inputs.forEach(input => {
        const grade = input.value.toUpperCase();
        const credits = parseFloat(input.dataset.credits);
        input.classList.remove('invalid');

        if (grade === '') {
            hasEmptyGrade = true;
            input.classList.add('invalid');
            return;
        }

        if (grade in gradePoints) {
            totalPoints += gradePoints[grade] * credits;
        } else {
            notify('Invalid grade entered! Please select a valid grade from the dropdown.');
            return;
        }
    });

    if (hasEmptyGrade) {
        document.querySelector('#subjectsContainer .invalid')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        notify('Please select grades for all subjects!');
        return;
    }

    const gpa = totalPoints / totalCredits;
    showResult('gpaResult', 'Semester GPA', gpa.toFixed(2));
}

document.getElementById('calculateCGPA').addEventListener('click', function () {
    const cgpaInputs = document.getElementById('cgpaInputs');
    if (cgpaInputs.classList.contains('hidden')) {
        cgpaInputs.classList.remove('hidden');
    } else {
        cgpaInputs.classList.add('hidden');
    }
});


document.addEventListener("DOMContentLoaded", () => {
    const semButtons = document.querySelectorAll("#sem1, #sem2, #sem3, #sem4, #sem5, #sem6");
    const cgpaButton = document.getElementById("calculateCGPA");


    semButtons.forEach(button => {
        button.disabled = true;
        button.style.opacity = '0.5';
        button.style.cursor = 'not-allowed';
    });

    cgpaButton.classList.remove("hidden");
});

document.getElementById("submitCGPA").addEventListener("click", () => {
    const gpa1 = parseFloat(document.getElementById("gpa1").value);
    const gpa2 = parseFloat(document.getElementById("gpa2").value);
    const gpa3 = parseFloat(document.getElementById("gpa3").value);
    const gpa4 = parseFloat(document.getElementById("gpa4").value);
    const gpa5 = parseFloat(document.getElementById("gpa5").value);
    const gpa6 = parseFloat(document.getElementById("gpa6").value);
    const cgpaResult = document.getElementById("cgpaResult");

    const isHonors = document.getElementById('isHonors') && document.getElementById('isHonors').checked;
    const isAptitude = document.getElementById('isAptitude').checked;
    const credits = [20, 18, 22, 23, isHonors ? 31 : 25, (isHonors ? 33 : 27) + (isAptitude ? 3 : 0)];
    const gpas = [gpa1, gpa2, gpa3, gpa4, gpa5, gpa6];

    let totalPoints = 0;
    let totalCredits = 0;
    let filledCount = 0;

    for (let i = 0; i < 6; i++) {
        if (!isNaN(gpas[i])) {
            if (gpas[i] < 0 || gpas[i] > 10) {
                notify("Please enter valid GPAs between 0 and 10 only.");
                return;
            }
            totalPoints += gpas[i] * credits[i];
            totalCredits += credits[i];
            filledCount++;
        }
    }

    if (filledCount < 2) {
        notify("Please enter at least two GPA values to calculate CGPA.");
        return;
    }

    const cgpa = totalPoints / totalCredits;

    showResult('cgpaResult', 'CGPA', cgpa.toFixed(3), `Across ${filledCount} semesters`);
});

/* ---------- UI helpers (presentation only) ---------- */
let toastTimer;
function notify(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}

function showResult(id, label, value, note = 'out of 10') {
    const el = document.getElementById(id);
    const pct = Math.min(parseFloat(value) * 10, 100);
    el.innerHTML = `<span class="result-label">${label}</span>
        <span class="result-value">${value}</span>
        <span class="meter" aria-hidden="true"><i style="width:${pct}%"></i></span>
        <span class="result-sub">${note}</span>`;
    el.classList.remove('hidden');
    el.style.animation = 'none';
    void el.offsetWidth; // restart the entrance animation on recalculation
    el.style.animation = '';
    el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

document.getElementById('batchYear').addEventListener('change', e => {
    document.getElementById('emptyState').textContent = e.target.value
        ? 'Pick a semester to list its subjects.'
        : 'Select your batch to unlock the semesters.';
});

document.getElementById('subjectsContainer').addEventListener('change', e => e.target.classList.remove('invalid'));

/* Theme toggle */
document.getElementById('themeToggle').addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('gm-theme', next); } catch (e) { /* storage unavailable */ }
});

/* Mobile menu */
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
function setMenu(open) {
    navLinks.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
}
menuToggle.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
navLinks.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

/* Reveal "How it works" cards on scroll */
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
    }), { threshold: 0.15 });
    revealEls.forEach(el => io.observe(el));
} else {
    revealEls.forEach(el => el.classList.add('in'));
}

/* Navbar: elevate on scroll, highlight the current section */
const navEl = document.querySelector('.nav');
const onScroll = () => navEl.classList.toggle('scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

if ('IntersectionObserver' in window) {
    const spyLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
    const spy = new IntersectionObserver(entries => entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        spyLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
    }), { rootMargin: '-40% 0px -55% 0px' });
    ['top', 'calculator', 'how'].forEach(id => spy.observe(document.getElementById(id)));
}
