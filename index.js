let monitorVotes = {
    suresh:0,
    deepak:0,
    abhik:0
}


function getVotes(){
    
    // Now we have to fetch data over here using get method


    axios.get("https://6b156b0baa93651fbc366e6b.mockapi.io/api/vi/users/").then((response)=>{
        let students = response.data;
         
        let suresh = students.filter((student)=>student.monitor === "suresh");
        let deepak = students.filter((student)=>student.monitor === "deepak");
        let abhik = students.filter((student)=>student.monitor === "abhik");

        document.getElementById("suresh-count").innerText = suresh.length;
        document.getElementById("deepak-count").innerText = deepak.length;
        document.getElementById("abhik-count").innerText = abhik.length;

        document.getElementById("total-count").innerText = suresh.length + deepak.length + abhik.length;

        // Now here we have to update UI..

        document.querySelector(".first-ul").innerHTML = suresh.map((student)=>`<li class = "li-data"> <span>${student.name}</span> 
        <button class = "delete-btn" data-id = "${student.id}">Delete</button></li>`).join("");

        document.querySelector(".second-ul").innerHTML = deepak.map((student)=>`<li class = "li-data"><span>${student.name} </span>
        <button class = "delete-btn" data-id = "${student.id}">Delete</button></li>`).join("");

        document.querySelector(".third-ul").innerHTML = abhik.map((student)=>`<li class = "li-data"><span>${student.name}</span> 
        <button class = "delete-btn" data-id = "${student.id}">Delete</button></li>`).join("");

// a61e4471918057ecf31226b67795fe591e61c710
        // Now WE have to update out UI.. or delete student data

        document.querySelectorAll("ul").forEach((ul)=>{
            ul.addEventListener("click",(event)=>{
                if (event.target.classList.contains("delete-btn")){
                    let id = event.target.dataset.id;

                    axios.delete(`https://6b156b0baa93651fbc366e6b.mockapi.io/api/vi/users/${id}`)
                    .then((response)=>
                        {
                            console.log(response);
                            getVotes()
                }
                )
                    .catch((err)=>console.log(err)
                    )
                }
            })
        })
        
    }).catch((err)=>console.log(err))
}

getVotes();


function handleForm(event){
    event.preventDefault();
    let monitor = event.target.elements.monitor.value;
    monitorVotes[monitor]++

    let votingData = {
        name:event.target.username.value,
        monitor:monitor,
        voteCount:monitorVotes[monitor]
    }

    axios.post("https://6b156b0baa93651fbc366e6b.mockapi.io/api/vi/users",votingData)
    .then((response)=>{console.log(response.data)
        window.location.reload();
        // displayStudent(response.data);
    })
    .catch((err)=>console.log(err));



    // console.log(usersData);

}


// function displayStudent(student){
//     let student = document.createElement("li");

// }
