// Student Information System shared browser storage and rendering helpers.

function getStoredList(key) {
    try {
        var value = JSON.parse(localStorage.getItem(key) || '[]');
        return Array.isArray(value) ? value : [];
    } catch (error) {
        return [];
    }
}

function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function(character) {
        return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[character];
    });
}

function renderStudents() {
    var students = getStoredList('sis_students');
    var tbody = document.getElementById('students-body');
    if (!tbody) return;
    tbody.innerHTML = '';

    if (!students.length) {
        tbody.innerHTML = '<tr><td colspan="8" class="text-center text-muted py-4">No records found. <a href="add-student.html">Add your first student</a>.</td></tr>';
        return;
    }

    students.forEach(function(student, index) {
        var row = document.createElement('tr');
        row.innerHTML = '<td>' + (index + 1) + '</td>' +
            '<td><strong>' + escapeHtml(student.name) + '</strong></td>' +
            '<td>' + escapeHtml(student.email) + '</td>' +
            '<td><span class="badge bg-secondary">' + escapeHtml(student.roll_no) + '</span></td>' +
            '<td>' + escapeHtml(student.course || '-') + '</td>' +
            '<td>' + escapeHtml(student.semester || '-') + '</td>' +
            '<td>' + escapeHtml(student.phone || '-') + '</td>' +
            '<td class="text-end text-nowrap"><button class="btn btn-sm btn-outline-primary" data-action="edit" title="Edit" aria-label="Edit ' + escapeHtml(student.name) + '"><i class="fas fa-edit" aria-hidden="true"></i></button> ' +
            '<button class="btn btn-sm btn-outline-danger" data-action="delete" title="Delete" aria-label="Delete ' + escapeHtml(student.name) + '"><i class="fas fa-trash" aria-hidden="true"></i></button></td>';
        row.querySelector('[data-action="edit"]').addEventListener('click', function() { window.editStudent(student.id); });
        row.querySelector('[data-action="delete"]').addEventListener('click', function() { window.deleteStudent(student.id); });
        tbody.appendChild(row);
    });
}

function renderCourses() {
    var courses = getStoredList('sis_courses');
    var tbody = document.getElementById('courses-body');
    if (!tbody) return;
    tbody.innerHTML = '';
    if (!courses.length) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center text-muted py-4">No course records found.</td></tr>';
        return;
    }
    courses.forEach(function(course, index) {
        var row = document.createElement('tr');
        row.innerHTML = '<td>' + (index + 1) + '</td><td><strong>' + escapeHtml(getStudentName(course.student_id, course.student_name)) + '</strong></td>' +
            '<td>' + escapeHtml(getStudentRollNo(course.student_id)) + '</td><td>' + escapeHtml(course.course_name) + '</td>' +
            '<td><span class="badge bg-info">' + escapeHtml(course.grade || 'N/A') + '</span></td><td>' + escapeHtml(course.credits) + '</td>' +
            '<td class="text-end"><button class="btn btn-sm btn-outline-danger" data-action="delete" title="Delete" aria-label="Delete course record"><i class="fas fa-trash" aria-hidden="true"></i></button></td>';
        row.querySelector('[data-action="delete"]').addEventListener('click', function() { window.deleteCourse(course.id); });
        tbody.appendChild(row);
    });
}

function populateStudentSelect() {
    var select = document.getElementById('course-student-select');
    if (!select) return;
    select.innerHTML = '<option value="">-- Select Student --</option>';
    getStoredList('sis_students').forEach(function(student) {
        var option = document.createElement('option');
        option.value = student.id;
        option.textContent = (student.name || 'Unnamed Student') + ' (' + (student.roll_no || '-') + ')';
        select.appendChild(option);
    });
}

function getStudentRollNo(studentId) {
    var student = getStoredList('sis_students').find(function(item) { return String(item.id) === String(studentId); });
    return student ? student.roll_no : '-';
}

function getStudentName(studentId, fallback) {
    var student = getStoredList('sis_students').find(function(item) { return String(item.id) === String(studentId); });
    return student ? student.name : (fallback || 'Unknown Student');
}

function updateStats() {
    var statStudents = document.getElementById('stat-students');
    var statCourses = document.getElementById('stat-courses');
    if (statStudents) statStudents.textContent = getStoredList('sis_students').length;
    if (statCourses) statCourses.textContent = getStoredList('sis_courses').length;
}

window.deleteStudent = function(id) {
    if (!window.confirm('Are you sure you want to delete this student? Their course records will also be deleted.')) return;
    localStorage.setItem('sis_students', JSON.stringify(getStoredList('sis_students').filter(function(student) { return String(student.id) !== String(id); })));
    localStorage.setItem('sis_courses', JSON.stringify(getStoredList('sis_courses').filter(function(course) { return String(course.student_id) !== String(id); })));
    renderStudents();
    renderCourses();
    populateStudentSelect();
    updateStats();
};

window.editStudent = function(id) {
    window.location.href = 'add-student.html?id=' + encodeURIComponent(id);
};

window.deleteCourse = function(id) {
    if (!window.confirm('Are you sure you want to delete this course record?')) return;
    localStorage.setItem('sis_courses', JSON.stringify(getStoredList('sis_courses').filter(function(course) { return String(course.id) !== String(id); })));
    renderCourses();
    updateStats();
};
