const studentForm = document.getElementById('studentForm');
const studentList = document.getElementById('studentList');
const errorDiv = document.getElementById('error');
const students = [];
studentForm.addEventListener('submit', function(event) {
 event.preventDefault();
 const studentId = document.getElementById('studentId').value;
 const studentName = document.getElementById('studentName').value;
FRONT END WEB DEVELOPMENT CS1102-1 Lab Manual
 const studentAge = document.getElementById('studentAge').value;
 try {
 addStudent(studentId, studentName, studentAge);
 displayStudents();
 errorDiv.textContent = '';
 } catch (error) {
 errorDiv.textContent = error.message;
 }
 studentForm.reset();
});
function addStudent(id, name, age) {
 if (!id || !name || !age) {
 throw new Error('All fields are required.');
 }
 if (isNaN(age) || age <= 0) {
 throw new Error('Age must be a positive number.');
 }
 const studentExists = students.some(student => student.id === id);
 if (studentExists) {
 throw new Error('Student ID already exists.');
 }
FRONT END WEB DEVELOPMENT CS1102-1 Lab Manual
 const student = {
 id,
 name,
 age: parseInt(age, 10)
 };
 students.push(student);
}
function displayStudents() {
 studentList.innerHTML = '';
 students.forEach(student => {
 const li = document.createElement('li');
 li.textContent = `ID: ${student.id}, Name: ${student.name}, Age:
${student.age}`;
 studentList.appendChild(li);
 });
}
Expected
