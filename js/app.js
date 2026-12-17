// Student Information System - JS
// Data save hota hai browser ke localStorage mein

function renderStudents() {
    var students = JSON.parse(localStorage.getItem('sis_students') || '[]');
    var tbody = document.getElementById('students-body');

    if (!tbody) return;

    tbody.innerHTML = '';

    if (students.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="text-center text-muted py-4">Koi record nahi mila. <a href="add-student.html">Pehla student add karein</a>.</td></tr>';
        return;
    }

    students.forEach(function(student, index) {
        var row = '<tr>' +
            '<td>' + (index + 1) + '</td>' +
            '<td><strong>' + student.name + '</strong></td>' +
            '<td>' + student.email + '</td>' +
            '<td><span class="badge bg-secondary">' + student.roll_no + '</span></td>' +
            '<td>' + (student.course || '-') + '</td>' +
            '<td>' + (student.semester || '-') + '</td>' +
            '<td>' + (student.phone || '-') + '</td>' +
            '<td class="text-end">' +
            '<button class="btn btn-sm btn-outline-primary" onclick="editStudent(' + student.id + ')" title="Edit"><i class="fas fa-edit"></i></button> ' +
            '<button class="btn btn-sm btn-outline-danger" onclick="deleteStudent(' + student.id + ')" title="Delete"><i class="fas fa-trash"></i></button>' +
            '</td>' +
            '</tr>';
        tbody.innerHTML += row;
    });
}

function renderCourses() {
    var courses = JSON.parse(localStorage.getItem('sis_courses') || '[]');
    var tbody = document.getElementById('courses-body');

    if (!tbody) return;

    tbody.innerHTML = '';

    if (courses.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center text-muted py-4">Koi course record nahi hai.</td></tr>';
        return;
    }

    courses.forEach(function(course, index) {
        var row = '<tr>' +
            '<td>' + (index + 1) + '</td>' +
            '<td><strong>' + course.student_name + '</strong></td>' +
            '<td>' + getStudentRollNo(course.student_id) + '</td>' +
            '<td>' + course.course_name + '</td>' +
            '<td><span class="badge bg-info">' + (course.grade || 'N/A') + '</span></td>' +
            '<td>' + course.credits + '</td>' +
            '<td class="text-end"><button class="btn btn-sm btn-outline-danger" onclick="deleteCourse(' + course.id + ')" title="Delete"><i class="fas fa-trash"></i></button></td>' +
            '</tr>';
        tbody.innerHTML += row;
    });
}

function populateStudentSelect() {
    var select = document.getElementById('course-student-select');
    if (!select) return;

    var students = JSON.parse(localStorage.getItem('sis_students') || '[]');
    select.innerHTML = '<option value="">-- Student select karein --</option>';

    students.forEach(function(s) {
        var option = document.createElement('option');
        option.value = s.id;
        option.textContent = s.name + ' (' + s.roll_no + ') ';
        select.appendChild(option);
    });
}

function getStudentRollNo(studentId) {
    var students = JSON.parse(localStorage.getItem('sis_students') || '[]');
    var student = students.find(function(s) { return s.id === studentId; });
    return student ? student.roll_no : '-';}

function updateStats() {
    var students = JSON.parse(localStorage.getItem('sis_students') || '[]');
    var courses = JSON.parse(localStorage.getItem('sis_courses') || '[]');

    var statStudents = document.getElementById('stat-students');
    var statCourses = document.getElementById('stat-courses');

    if (statStudents) statStudents.textContent = students.length;
    if (statCourses) statCourses.textContent = courses.length;
}

window.deleteStudent = function(id) {
    if (!confirm('Kya vapis ye student delete karna chahte ho?')) return;

    var students = JSON.parse(localStorage.getItem('sis_students') || '[]');
    students = students.filter(function(s) { return s.id !== id; });
    localStorage.setItem('sis_students', JSON.stringify(students));

    var courses = JSON.parse(localStorage.getItem('sis_courses') || '[]');
    courses = courses.filter(function(c) { return c.student_id !== id; });
    localStorage.setItem('sis_courses', JSON.stringify(courses));

    renderStudents();
    renderCourses();
    updateStats();
};

window.editStudent = function(id) {
    var students = JSON.parse(localStorage.getItem('sis_students') || '[]');
    var student = students.find(function(s) { return s.id === id; });
    if (student) {
        alert('Edit:\nNaam: ' + student.name + '\nEmail: ' + student.email + '\nRoll No: ' + student.roll_no + '\n\nAdd Student page se update karein.');
    }
};

window.deleteCourse = function(id) {
    if (!confirm('Course record delete karna hai?')) return;

    var courses = JSON.parse(localStorage.getItem('sis_courses') || '[]');
    courses = courses.filter(function(c) { return c.id !== id; });
    localStorage.setItem('sis_courses', JSON.stringify(courses));

    renderCourses();
    updateStats();
};