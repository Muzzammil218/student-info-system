// Student Information System - Static JavaScript
// Data is stored in browser localStorage for demo purposes

function initSampleData() {
    const students = JSON.parse(localStorage.getItem('sis_students') || '[]');
    const courses = JSON.parse(localStorage.getItem('sis_courses') || '[]');

    if (students.length === 0) {
        const sampleStudents = [
            {
                id: 1,
                name: 'Ahmed Khan',
                email: 'ahmed@email.com',
                roll_no: 'BSIT-2023-001',
                course: 'Computer Science',
                semester: 'Fall 2023',
                phone: '+92 300 0000001',
                address: 'Karachi, Pakistan',
                created_at: new Date().toISOString()
            },
            {
                id: 2,
                name: 'Fatima Ali',
                email: 'fatima@email.com',
                roll_no: 'BSIT-2023-002',
                course: 'Information Technology',
                semester: 'Fall 2023',
                phone: '+92 300 0000002',
                address: 'Lahore, Pakistan',
                created_at: new Date().toISOString()
            },
            {
                id: 3,
                name: 'Usman Malik',
                email: 'usman@email.com',
                roll_no: 'BSIT-2023-003',
                course: 'Software Engineering',
                semester: 'Spring 2024',
                phone: '+92 300 0000003',
                address: 'Islamabad, Pakistan',
                created_at: new Date().toISOString()
            }
        ];
        localStorage.setItem('sis_students', JSON.stringify(sampleStudents));
    }

    if (courses.length === 0) {
        const sampleCourses = [
            {
                id: 1,
                student_id: 1,
                student_name: 'Ahmed Khan',
                course_name: 'Database Systems',
                grade: 'A',
                credits: 3
            },
            {
                id: 2,
                student_id: 2,
                student_name: 'Fatima Ali',
                course_name: 'Web Development',
                grade: 'B+',
                credits: 3
            },
            {
                id: 3,
                student_id: 3,
                student_name: 'Usman Malik',
                course_name: 'Operating Systems',
                grade: 'A-',
                credits: 4
            }
        ];
        localStorage.setItem('sis_courses', JSON.stringify(sampleCourses));
    }
}

function renderStudents() {
    initSampleData();
    const students = JSON.parse(localStorage.getItem('sis_students') || '[]');
    const tbody = document.getElementById('students-body');

    if (!tbody) return;

    tbody.innerHTML = '';

    if (students.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="text-center text-muted py-4">No students found. <a href="add-student.html" class="text-decoration-none">Add your first student</a>.</td></tr>';
        return;
    }

    students.forEach((student, index) => {
        const row = `
            <tr>
                <td>${index + 1}</td>
                <td><strong>${student.name}</strong></td>
                <td>${student.email}</td>
                <td><span class="badge bg-secondary">${student.roll_no}</span></td>
                <td>${student.course || '-'}</td>
                <td>${student.semester || '-'}</td>
                <td>${student.phone || '-'}</td>
                <td class="text-end">
                    <button class="btn btn-sm btn-outline-primary" onclick="editStudent(${student.id})" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-sm btn-outline-danger" onclick="deleteStudent(${student.id})" title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

function renderCourses() {
    initSampleData();
    const courses = JSON.parse(localStorage.getItem('sis_courses') || '[]');
    const tbody = document.getElementById('courses-body');

    if (!tbody) return;

    tbody.innerHTML = '';

    if (courses.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center text-muted py-4">No course records found.</td></tr>';
        return;
    }

    courses.forEach((course, index) => {
        const row = `
            <tr>
                <td>${index + 1}</td>
                <td><strong>${course.student_name}</strong></td>
                <td>${getStudentRollNo(course.student_id)}</td>
                <td>${course.course_name}</td>
                <td><span class="badge bg-info">${course.grade || 'N/A'}</span></td>
                <td>${course.credits}</td>
                <td class="text-end">
                    <button class="btn btn-sm btn-outline-danger" onclick="deleteCourse(${course.id})" title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

function populateStudentSelect() {
    const select = document.getElementById('course-student-select');
    if (!select) return;

    const students = JSON.parse(localStorage.getItem('sis_students') || '[]');
    select.innerHTML = '<option value="">-- Select Student --</option>';

    students.forEach(s => {
        const option = document.createElement('option');
        option.value = s.id;
        option.textContent = s.name + ' (' + s.roll_no + ') ';
        select.appendChild(option);
    });
}

function getStudentRollNo(studentId) {
    const students = JSON.parse(localStorage.getItem('sis_students') || '[]');
    const student = students.find(s => s.id === studentId);
    return student ? student.roll_no : '-';}

function updateStats() {
    const students = JSON.parse(localStorage.getItem('sis_students') || '[]');
    const courses = JSON.parse(localStorage.getItem('sis_courses') || '[]');

    const statStudents = document.getElementById('stat-students');
    const statCourses = document.getElementById('stat-courses');

    if (statStudents) statStudents.textContent = students.length;
    if (statCourses) statCourses.textContent = courses.length;
}

window.deleteStudent = function(id) {
    if (!confirm('Are you sure you want to delete this student?')) return;

    let students = JSON.parse(localStorage.getItem('sis_students') || '[]');
    students = students.filter(s => s.id !== id);
    localStorage.setItem('sis_students', JSON.stringify(students));

    let courses = JSON.parse(localStorage.getItem('sis_courses') || '[]');
    courses = courses.filter(c => c.student_id !== id);
    localStorage.setItem('sis_courses', JSON.stringify(courses));

    renderStudents();
    renderCourses();
    updateStats();
};

window.editStudent = function(id) {
    const students = JSON.parse(localStorage.getItem('sis_students') || '[]');
    const student = students.find(s => s.id === id);
    if (student) {
        alert('Edit functionality:\nName: ' + student.name + '\nEmail: ' + student.email + '\nRoll No: ' + student.roll_no + '\n\nGo to Add Student page to update records.');
    }
};

window.deleteCourse = function(id) {
    if (!confirm('Delete this course record?')) return;

    let courses = JSON.parse(localStorage.getItem('sis_courses') || '[]');
    courses = courses.filter(c => c.id !== id);
    localStorage.setItem('sis_courses', JSON.stringify(courses));

    renderCourses();
    updateStats();
};