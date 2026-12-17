import os
from flask import Flask, render_template, request, redirect, url_for, session, flash, g
import sqlite3

app = Flask(__name__)
app.secret_key = os.environ.get('SECRET_KEY', 'dev-secret-key-change-in-production')

DATABASE = os.path.join(app.instance_path, 'sis.db')


def get_db():
    if 'db' not in g:
        g.db = sqlite3.connect(DATABASE)
        g.db.row_factory = sqlite3.Row
    return g.db


@app.teardown_appcontext
def close_db(exception):
    db = g.pop('db', None)
    if db is not None:
        db.close()


def init_db():
    db = get_db()
    db.execute('''
        CREATE TABLE IF NOT EXISTS students (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE,
            roll_no TEXT NOT NULL UNIQUE,
            course TEXT,
            semester TEXT,
            phone TEXT,
            address TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    db.execute('''
        CREATE TABLE IF NOT EXISTS courses (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            student_id INTEGER NOT NULL,
            course_name TEXT NOT NULL,
            grade TEXT,
            credits INTEGER DEFAULT 3,
            FOREIGN KEY (student_id) REFERENCES students (id) ON DELETE CASCADE
        )
    ''')
    db.commit()


@app.before_request
def before_request():
    try:
        init_db()
    except Exception:
        pass

# ---------------------------------------------------------------------------
# AUTH ROUTES
# ---------------------------------------------------------------------------

@app.route('/')
def index():
    if 'user_id' not in session:
        return redirect(url_for('login'))
    db = get_db()
    students = db.execute('SELECT COUNT(*) AS cnt FROM students').fetchone()['cnt']
    courses = db.execute('SELECT COUNT(*) AS cnt FROM courses').fetchone()['cnt']
    return render_template('index.html', students=students, courses=courses)


@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        roll_no = request.form.get('roll_no', '').strip()
        if not roll_no:
            flash('Please enter your roll number.', 'danger')
            return render_template('login.html')
        db = get_db()
        student = db.execute('SELECT * FROM students WHERE roll_no = ?', (roll_no,)).fetchone()
        if student:
            session['user_id'] = student['id']
            session['user_name'] = student['name']
            session['roll_no'] = student['roll_no']
            flash(f'Welcome back, {student["name"]}!', 'success')
            return redirect(url_for('index'))
        else:
            flash('Roll number not found. Please register first.', 'danger')
    return render_template('login.html')


@app.route('/register', methods=['GET', 'POST'])
def register():
    if request.method == 'POST':
        name = request.form.get('name', '').strip()
        email = request.form.get('email', '').strip()
        roll_no = request.form.get('roll_no', '').strip()
        course = request.form.get('course', '').strip()
        semester = request.form.get('semester', '').strip()
        phone = request.form.get('phone', '').strip()
        address = request.form.get('address', '').strip()

        if not name or not email or not roll_no:
            flash('Name, email, and roll number are required.', 'danger')
            return render_template('register.html')

        db = get_db()
        try:
            db.execute(
                'INSERT INTO students (name, email, roll_no, course, semester, phone, address) VALUES (?, ?, ?, ?, ?, ?, ?)',
                (name, email, roll_no, course, semester, phone, address)
            )
            db.commit()
            flash('Registration successful! You can now log in.', 'success')
            return redirect(url_for('login'))
        except sqlite3.IntegrityError:
            flash('Email or roll number already exists.', 'danger')
    return render_template('register.html')


@app.route('/logout')
def logout():
    session.clear()
    flash('You have been logged out.', 'info')
    return redirect(url_for('login'))

# ---------------------------------------------------------------------------
# STUDENT CRUD ROUTES
# ---------------------------------------------------------------------------

@app.route('/students')
def students():
    if 'user_id' not in session:
        return redirect(url_for('login'))
    db = get_db()
    all_students = db.execute('SELECT * FROM students ORDER BY created_at DESC').fetchall()
    return render_template('students.html', students=all_students)


@app.route('/students/add', methods=['GET', 'POST'])
def add_student():
    if 'user_id' not in session:
        return redirect(url_for('login'))
    if request.method == 'POST':
        name = request.form.get('name', '').strip()
        email = request.form.get('email', '').strip()
        roll_no = request.form.get('roll_no', '').strip()
        course = request.form.get('course', '').strip()
        semester = request.form.get('semester', '').strip()
        phone = request.form.get('phone', '').strip()
        address = request.form.get('address', '').strip()

        if not name or not email or not roll_no:
            flash('Name, email, and roll number are required.', 'danger')
            return render_template('add_student.html')

        db = get_db()
        try:
            db.execute(
                'INSERT INTO students (name, email, roll_no, course, semester, phone, address) VALUES (?, ?, ?, ?, ?, ?, ?)',
                (name, email, roll_no, course, semester, phone, address)
            )
            db.commit()
            flash('Student added successfully.', 'success')
            return redirect(url_for('students'))
        except sqlite3.IntegrityError:
            flash('Email or roll number already exists.', 'danger')
    return render_template('add_student.html')


@app.route('/students/edit/<int:student_id>', methods=['GET', 'POST'])
def edit_student(student_id):
    if 'user_id' not in session:
        return redirect(url_for('login'))
    db = get_db()
    student = db.execute('SELECT * FROM students WHERE id = ?', (student_id,)).fetchone()
    if student is None:
        flash('Student not found.', 'danger')
        return redirect(url_for('students'))

    if request.method == 'POST':
        name = request.form.get('name', '').strip()
        email = request.form.get('email', '').strip()
        roll_no = request.form.get('roll_no', '').strip()
        course = request.form.get('course', '').strip()
        semester = request.form.get('semester', '').strip()
        phone = request.form.get('phone', '').strip()
        address = request.form.get('address', '').strip()

        if not name or not email or not roll_no:
            flash('Name, email, and roll number are required.', 'danger')
            return render_template('edit_student.html', student=student)

        try:
            db.execute(
                'UPDATE students SET name=?, email=?, roll_no=?, course=?, semester=?, phone=?, address=? WHERE id=?',
                (name, email, roll_no, course, semester, phone, address, student_id)
            )
            db.commit()
            flash('Student updated successfully.', 'success')
            return redirect(url_for('students'))
        except sqlite3.IntegrityError:
            flash('Email or roll number already exists.', 'danger')

    return render_template('edit_student.html', student=student)


@app.route('/students/delete/<int:student_id>')
def delete_student(student_id):
    if 'user_id' not in session:
        return redirect(url_for('login'))
    db = get_db()
    db.execute('DELETE FROM students WHERE id = ?', (student_id,))
    db.commit()
    flash('Student deleted successfully.', 'success')
    return redirect(url_for('students'))


@app.route('/logout')
def logout():
    session.clear()
    flash('You have been logged out.', 'info')
    return redirect(url_for('login'))

# ---------------------------------------------------------------------------
# COURSES & GRADES
# ---------------------------------------------------------------------------

@app.route('/courses')
def courses():
    if 'user_id' not in session:
        return redirect(url_for('login'))
    db = get_db()
    all_courses = db.execute('''
        SELECT c.*, s.name AS student_name, s.roll_no
        FROM courses c
        JOIN students s ON c.student_id = s.id
        ORDER BY c.id DESC
    ''').fetchall()
    all_students = db.execute('SELECT * FROM students ORDER BY name').fetchall()
    return render_template('courses.html', courses=all_courses, students=all_students)


@app.route('/courses/add', methods=['POST'])
def add_course():
    if 'user_id' not in session:
        return redirect(url_for('login'))
    student_id = request.form.get('student_id', type=int)
    course_name = request.form.get('course_name', '').strip()
    grade = request.form.get('grade', '').strip()
    credits = request.form.get('credits', type=int, default=3)

    if not student_id or not course_name:
        flash('Student and course name are required.', 'danger')
        return redirect(url_for('courses'))

    db = get_db()
    db.execute(
        'INSERT INTO courses (student_id, course_name, grade, credits) VALUES (?, ?, ?, ?)',
        (student_id, course_name, grade, credits)
    )
    db.commit()
    flash('Course added successfully.', 'success')
    return redirect(url_for('courses'))


@app.route('/courses/delete/<int:course_id>')
def delete_course(course_id):
    if 'user_id' not in session:
        return redirect(url_for('login'))
    db = get_db()
    db.execute('DELETE FROM courses WHERE id = ?', (course_id,))
    db.commit()
    flash('Course deleted successfully.', 'success')
    return redirect(url_for('courses'))


if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=int(os.environ.get('PORT', 5000)))