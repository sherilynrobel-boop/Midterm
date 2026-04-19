let currentRegisteredStudent = null;

function clearAllErrorMessages() {
    const allErrorElements = document.getElementsByClassName('errorMsg');
    for (let i = 0; i < allErrorElements.length; i++) {
        allErrorElements[i].style.display = 'none';
    }
}

function sanitizeTextContent(inputText) {
    if (!inputText) return '';
    return inputText.replace(/[&<>]/g, function(matchCharacter) {
        if (matchCharacter === '&') return '&amp;';
        if (matchCharacter === '<') return '&lt;';
        if (matchCharacter === '>') return '&gt;';
        return matchCharacter;
    });
}

// ========== DEMONSTRATION OF ALL 5 SELECTORS ==========
function demonstrateAllSelectors() {
    // SELECTOR 1: getElementById - Selects the Full Name input field
    const nameField = document.getElementById('studentName');
    const demo1Span = document.getElementById('demoGetElementById');
    if (nameField && demo1Span) {
        const currentValue = nameField.value || '(empty)';
        demo1Span.innerHTML = `Found input with id="studentName". Current value: "<strong>${currentValue}</strong>"`;
        demo1Span.style.color = '#166534';
        nameField.style.border = '2px solid #166534';
        setTimeout(() => { nameField.style.border = '1px solid #cbd5e1'; }, 2000);
    }

    // SELECTOR 2: getElementsByClassName - Selects all error messages
    const allErrorMessages = document.getElementsByClassName('errorMsg');
    const demo2Span = document.getElementById('demoGetElementsByClassName');
    if (demo2Span) {
        const errorCount = allErrorMessages.length;
        demo2Span.innerHTML = `Found <strong>${errorCount}</strong> elements with class="errorMsg". They are hidden by default.`;
        demo2Span.style.color = '#166534';
        // Visual feedback: briefly show first error message
        if (allErrorMessages.length > 0) {
            const firstError = allErrorMessages[0];
            const originalDisplay = firstError.style.display;
            firstError.style.display = 'block';
            firstError.style.backgroundColor = '#fee2e2';
            setTimeout(() => {
                firstError.style.display = originalDisplay;
                firstError.style.backgroundColor = '';
            }, 1500);
        }
    }

    // SELECTOR 3: getElementsByTagName - Selects all major sections
    const allSections = document.getElementsByTagName('section');
    const demo3Span = document.getElementById('demoGetElementsByTagName');
    if (demo3Span) {
        const sectionCount = allSections.length;
        demo3Span.innerHTML = `Found <strong>${sectionCount}</strong> &lt;section&gt; elements in the document.`;
        demo3Span.style.color = '#166534';
        // Visual feedback: highlight all sections briefly
        for (let i = 0; i < allSections.length; i++) {
            const originalBg = allSections[i].style.backgroundColor;
            allSections[i].style.backgroundColor = '#dbeafe';
            setTimeout(() => {
                allSections[i].style.backgroundColor = originalBg;
            }, 1000);
        }
    }

    // SELECTOR 4: querySelector - Selects the info box inside dashboard
    const infoBox = document.querySelector('#dashboardView .infoBox');
    const demo4Span = document.getElementById('demoQuerySelector');
    if (infoBox && demo4Span) {
        demo4Span.innerHTML = 'Found element with selector <strong>"#dashboardView .infoBox"</strong> (the info box above)';
        demo4Span.style.color = '#166534';
        infoBox.style.backgroundColor = '#fef3c7';
        infoBox.style.transition = '0.3s';
        setTimeout(() => { infoBox.style.backgroundColor = '#f1f5f9'; }, 1500);
    }

    // SELECTOR 5: querySelectorAll - Selects all password fields
    const allPasswordFields = document.querySelectorAll("input[type='password']");
    const demo5Span = document.getElementById('demoQuerySelectorAll');
    if (demo5Span) {
        const passwordCount = allPasswordFields.length;
        demo5Span.innerHTML = `Found <strong>${passwordCount}</strong> password field(s) matching "input[type='password']".`;
        demo5Span.style.color = '#166534';
        // Visual feedback: highlight all password fields
        allPasswordFields.forEach(field => {
            const originalBorder = field.style.border;
            field.style.border = '2px solid #881337';
            setTimeout(() => { field.style.border = originalBorder; }, 1500);
        });
    }
}

function handleRegistration() {
    const fullStudentName = document.getElementById('studentName').value.trim();
    const studentDegree = document.getElementById('degreeProgram').value.trim();
    const studentEmailAddress = document.getElementById('regEmail').value.trim();
    const studentPassword = document.getElementById('regPassword').value;
    
    clearAllErrorMessages();
    
    let isFormValid = true;
    
    if (fullStudentName === '') {
        document.getElementById('studentNameError').style.display = 'block';
        isFormValid = false;
    }
    
    if (studentDegree === '') {
        document.getElementById('degreeError').style.display = 'block';
        isFormValid = false;
    }
    
    if (studentEmailAddress === '' || !studentEmailAddress.includes('@')) {
        document.getElementById('regEmailError').style.display = 'block';
        isFormValid = false;
    }
    
    if (studentPassword.length < 8) {
        document.getElementById('regPasswordError').style.display = 'block';
        isFormValid = false;
    }
    
    if (isFormValid) {
        currentRegisteredStudent = {
            fullName: fullStudentName,
            degreeProgram: studentDegree,
            emailAddress: studentEmailAddress,
            userPassword: studentPassword
        };
        
        document.getElementById('registrationView').style.display = 'none';
        document.getElementById('loginView').style.display = 'block';
        
        document.getElementById('loginEmail').value = '';
        document.getElementById('loginPassword').value = '';
        
        const emailErrorField = document.getElementById('loginEmailError');
        const passwordErrorField = document.getElementById('loginPasswordError');
        if (emailErrorField) emailErrorField.style.display = 'none';
        if (passwordErrorField) passwordErrorField.style.display = 'none';
    }
}

function handleLogin() {
    const enteredEmail = document.getElementById('loginEmail').value.trim();
    const enteredPassword = document.getElementById('loginPassword').value;
    
    document.getElementById('loginEmailError').style.display = 'none';
    document.getElementById('loginPasswordError').style.display = 'none';
    
    if (!currentRegisteredStudent) {
        alert('No account found. Please register first.');
        return;
    }
    
    let isAuthenticationValid = true;
    
    if (enteredEmail !== currentRegisteredStudent.emailAddress) {
        document.getElementById('loginEmailError').style.display = 'block';
        isAuthenticationValid = false;
    }
    
    if (enteredPassword !== currentRegisteredStudent.userPassword) {
        document.getElementById('loginPasswordError').style.display = 'block';
        isAuthenticationValid = false;
    }
    
    if (isAuthenticationValid) {
        document.getElementById('loginView').style.display = 'none';
        document.getElementById('dashboardView').style.display = 'block';
        
        initializeDashboardFeatures();
    }
}

const createAccountButton = document.getElementById('registerBtn');

if (createAccountButton) {
    createAccountButton.addEventListener('click', function(eventObject) {
        eventObject.preventDefault();
        handleRegistration();
    });
}

const authenticateLoginButton = document.getElementById('loginBtn');

if (authenticateLoginButton) {
    authenticateLoginButton.addEventListener('click', function(eventObject) {
        eventObject.preventDefault();
        handleLogin();
    });
}

// Demo button for selectors
const demoBtn = document.getElementById('demoSelectorsBtn');
if (demoBtn) {
    demoBtn.addEventListener('click', function() {
        demonstrateAllSelectors();
    });
}

function updateVirtualIdentificationCard() {
    if (!currentRegisteredStudent) return;
    
    const studentIdCardElement = document.getElementById('virtualIdCard');
    
    studentIdCardElement.innerHTML = `🎓 <strong>Student: ${sanitizeTextContent(currentRegisteredStudent.fullName)}</strong> | 📚 Program: ${sanitizeTextContent(currentRegisteredStudent.degreeProgram)}`;
    
    studentIdCardElement.style.color = '#1e3a8a';
    studentIdCardElement.style.fontWeight = '500';
}

function displayLoopPatternsInConsole() {
    console.log('========== LOOP TASK OUTPUT ==========');
    console.log('Hashtag Triangle Pattern (1 to 5 rows):');
    
    for (let rowCounter = 1; rowCounter <= 5; rowCounter++) {
        let hashPatternRow = '';
        for (let hashCounter = 1; hashCounter <= rowCounter; hashCounter++) {
            hashPatternRow += '#';
        }
        console.log(hashPatternRow);
    }
    
    console.log('\nEven numbers from 2 to 20:');
    for (let numberCounter = 2; numberCounter <= 20; numberCounter++) {
        if (numberCounter % 2 === 0) {
            console.log(numberCounter);
        }
    }
    console.log('======================================\n');
}

const runLoopsButton = document.getElementById('runLoopsBtn');
if (runLoopsButton) {
    runLoopsButton.addEventListener('click', function() {
        displayLoopPatternsInConsole();
        alert('Check the Console (F12) to see the triangle pattern and even numbers!');
    });
}

function attachScheduleToggleEventListener() {
    const scheduleToggleButton = document.getElementById('toggleScheduleBtn');
    const scheduleContainer = document.getElementById('scheduleDisplay');
    
    if (scheduleToggleButton && scheduleContainer) {
        const freshToggleButton = scheduleToggleButton.cloneNode(true);
        scheduleToggleButton.parentNode.replaceChild(freshToggleButton, scheduleToggleButton);
        
        freshToggleButton.addEventListener('click', function(eventObject) {
            eventObject.preventDefault();
            
            const isScheduleHidden = scheduleContainer.style.display === 'none' || 
                                     getComputedStyle(scheduleContainer).display === 'none';
            
            if (isScheduleHidden) {
                scheduleContainer.style.display = 'block';
                this.textContent = 'Hide Schedule';
            } else {
                scheduleContainer.style.display = 'none';
                this.textContent = 'View Schedule';
            }
        });
    }
}

function attachEnrollmentStatusEventListener() {
    const checkStatusButton = document.getElementById('checkStatusBtn');
    const creditUnitsInput = document.getElementById('creditUnits');
    const resultDisplayArea = document.getElementById('statusDisplay');
    
    if (checkStatusButton && creditUnitsInput && resultDisplayArea) {
        const freshCheckButton = checkStatusButton.cloneNode(true);
        checkStatusButton.parentNode.replaceChild(freshCheckButton, checkStatusButton);
        
        freshCheckButton.addEventListener('click', function(eventObject) {
            eventObject.preventDefault();
            
            const inputCreditValue = creditUnitsInput.value.trim();
            const totalCredits = Number(inputCreditValue);
            
            if (isNaN(totalCredits) || inputCreditValue === '') {
                resultDisplayArea.innerHTML = 'Please enter a valid number of credit units.';
                resultDisplayArea.style.color = '#dc2626';
                resultDisplayArea.style.background = '#fee2e2';
                resultDisplayArea.style.padding = '8px';
                resultDisplayArea.style.borderRadius = '6px';
                return;
            }
            
            if (totalCredits >= 12) {
                resultDisplayArea.innerHTML = `Status: Full-Time Student (${totalCredits} credits)`;
                resultDisplayArea.style.color = '#166534';
                resultDisplayArea.style.background = '#dcfce7';
                resultDisplayArea.style.padding = '8px';
                resultDisplayArea.style.borderRadius = '6px';
            } else if (totalCredits > 0 && totalCredits < 12) {
                resultDisplayArea.innerHTML = `Status: Part-Time Student (${totalCredits} credits)`;
                resultDisplayArea.style.color = '#9a3412';
                resultDisplayArea.style.background = '#ffedd5';
                resultDisplayArea.style.padding = '8px';
                resultDisplayArea.style.borderRadius = '6px';
            } else {
                resultDisplayArea.innerHTML = 'Credit units must be greater than 0.';
                resultDisplayArea.style.color = '#dc2626';
                resultDisplayArea.style.background = '#fee2e2';
                resultDisplayArea.style.padding = '8px';
                resultDisplayArea.style.borderRadius = '6px';
            }
        });
    }
}

function initializeDashboardFeatures() {
    if (!currentRegisteredStudent) return;
    
    updateVirtualIdentificationCard();
    attachScheduleToggleEventListener();
    attachEnrollmentStatusEventListener();
}

document.addEventListener('keypress', function(eventObject) {
    if (eventObject.key === 'Enter') {
        const registrationView = document.getElementById('registrationView');
        const loginView = document.getElementById('loginView');
        
        if (registrationView && registrationView.style.display === 'block') {
            eventObject.preventDefault();
            handleRegistration();
        } else if (loginView && loginView.style.display === 'block') {
            eventObject.preventDefault();
            handleLogin();
        }
    }
});

window.addEventListener('DOMContentLoaded', function() {
    clearAllErrorMessages();
    
    const registrationPanel = document.getElementById('registrationView');
    const loginPanel = document.getElementById('loginView');
    const dashboardPanel = document.getElementById('dashboardView');
    
    if (registrationPanel) registrationPanel.style.display = 'block';
    if (loginPanel) loginPanel.style.display = 'none';
    if (dashboardPanel) dashboardPanel.style.display = 'none';
    
    if (document.getElementById('studentName')) document.getElementById('studentName').value = '';
    if (document.getElementById('degreeProgram')) document.getElementById('degreeProgram').value = '';
    if (document.getElementById('regEmail')) document.getElementById('regEmail').value = '';
    if (document.getElementById('regPassword')) document.getElementById('regPassword').value = '';
    
    const scheduleContainerElement = document.getElementById('scheduleDisplay');
    const toggleButtonElement = document.getElementById('toggleScheduleBtn');
    if (scheduleContainerElement) scheduleContainerElement.style.display = 'none';
    if (toggleButtonElement) toggleButtonElement.textContent = 'View Schedule';
    
    const resultContainer = document.getElementById('statusDisplay');
    if (resultContainer) resultContainer.innerHTML = '';
    
    currentRegisteredStudent = null;
});