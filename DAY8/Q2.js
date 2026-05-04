function Student (name, email, department, dob, marks) {
        this.name = name;
        this.email = email;
        this.department = department;
        this.dob = dob;
        this.marks = marks; // This is the Array of Objects

  this.calculateTotalMarks = function()
     {
        // We use reduce to sum up 'mark' properties from the array of objects
        return this.marks.reduce((total, item) => total + Number(item.mark), 0);
    };
}


function handleStudentCreation() {
    // 1. Capture basic info from input tags
    const name = document.getElementById('sName').value;
    const email = document.getElementById('sEmail').value;
    const dept = document.getElementById('sDept').value;
    const dob = document.getElementById('sDob').value;

    // 2. Capture marks as an Array of Objects {subject, mark}
    const marksArray = [
        { subject: document.getElementById('sub1').value, mark: document.getElementById('m1').value },
        { subject: document.getElementById('sub2').value, mark: document.getElementById('m2').value },
        { subject: document.getElementById('sub3').value, mark: document.getElementById('m3').value }
    ];
    console.log(marksArray)

    // 3. Create the new Student instance
    const newStudent = new Student(name, email, dept, dob, marksArray);

    // 4. Output results to console as per assignment note
    console.log("Newly Created Student Object:", newStudent);
    console.log("Total Marks Calculated:", newStudent.calculateTotalMarks());
}
