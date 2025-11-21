/* Student Name: Joanne Brennan Elliott */
/* Student Number: X23410001*/
/* Web Design and Client Side Scripting */
/* Week 9 Lab Part #2.1 20.11.2025  

Create a web page that asks a user how many subjects they take, 
 and what marks they got in each subject. The application should then output their results

Bonus: Tell the user their grade from A-F based on their results

	    // keep track of each grade and add it to the total number of grades
        // this will be used to calculate the average later in the compute method below
		
       // for(int subjectNumber = 0; subjectNumber < numberOfSubjects; subjectNumber++){
       //     int grade = Integer.parseInt(JOptionPane.showInputDialog(null,"What grade did you get in subject number " + (subjectNumber+1) +":"));
       //     sumOfGrades += grade; 
       //     grades[subjectNumber] = grade; 

 -->
-*/
	function StudentInput() {
			const count = parseInt(document.getElementById('subjectCount').value);
			const marksSection = document.getElementById('marksSection');
			marksSection.innerHTML = ''; // Clear previous inputs
			
		
			if (isNaN(count) || count <= 0) {
				alert("Please enter a valid number of subjects.");
				return;
			}

			// Create input fields for marks
			for (let i = 1; i <= count; i++) {
				const label = document.createElement('label');
				label.textContent = `Marks for Subject ${i}: `;
				const input = document.createElement('input');
				input.type = 'number';
				input.min = '0';
				input.max = '100';
				input.required = true;
				input.id = `mark${i}`;
				marksSection.appendChild(label);
				marksSection.appendChild(input);
				marksSection.appendChild(document.createElement('br'));
			}
			
			 // Add submit button
			const submitBtn = document.createElement('button');
			submitBtn.textContent = "Calculate Results";
			submitBtn.onclick = calculateResults;
			marksSection.appendChild(submitBtn);
		}

	function calculateResults() {
		const count = parseInt(document.getElementById('subjectCount').value);
		let total = 0;
		let marksList = [];

		for (let i = 1; i <= count; i++) {
			const mark = parseFloat(document.getElementById(`mark${i}`).value);
	   
			marksList.push(mark);
			total += mark;
		}

		const average = (total / count) ;

		// Display results
		const resultsDiv = document.getElementById('results');
		resultsDiv.style.display = 'block';
		resultsDiv.innerHTML = `<h4>Results</h4>
			Total= ${total} 
			<p>Average: ${average}</p>
		`;
	}


