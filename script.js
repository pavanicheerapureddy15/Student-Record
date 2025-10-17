//connecting html content to javascript to read the data

const sform = document.getElementById('studrecord');
const slist = document.getElementById('studentList');
const ediv = document.getElementById("error");  

//creating javascript array to stre student objects
const Studentarray = [];

//creating submit click event nad listner to start data reading 
sform.addEventListener('submit', function(event) {
    event.preventDefault();  //To avoid refresh and reload of form and initiate data
    //read data from HTML from text feild and store it in js varible
    const sid = document.getElementById('stdid').value;
    const sname = document.getElementById('stdname').value;
    const sage = document.getElementById('stdage').value;
//
    try {
        addStudent(sid, sname, sage); // function call to add student details
        displayStudent(); //function call to display student details
        ediv.textContent = ''; 
    } catch (error) {
        ediv.textContent = error.message;
    }

    sform.reset();  // reset the form after processing
}); //end of main function

function addStudent(sid, sname, sage) {
    if (!sid || !sname || !sage) {
        throw new Error('All fields are required'); 
    }

    if (isNaN(sage) || sage <= 0) {
        throw new Error('Age must be a positive number');
    }

    const Studentexists = Studentarray.some(studentobject => studentobject.sid === sid);
    if (Studentexists) {
        throw new Error('Student ID already exists');
    }

    const studentobject = {
        sid,
        sname,
        sage: parseInt(sage, 10)  // parseInt not passInt, fixed parenthesis
    };

    Studentarray.push(studentobject);
}

function displayStudent() {
    slist.innerHTML = '';
    Studentarray.forEach(studentobject => {  // forEach not foreach
        const li = document.createElement('li');
        li.textContent = `ID: ${studentobject.sid}, Name: ${studentobject.sname}, Age: ${studentobject.sage}`;  // Use template literals with backticks
        slist.appendChild(li);
    });
}

