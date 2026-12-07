let myleads=[];
const inputel=document.getElementById("input-el");
const ulEl=document.getElementById("ulEl");
const ulEls=document.getElementById("ulEls");
const saveTab=document.getElementById("save-tab");
const inputShow=document.getElementById("input-show");
const inputDel=document.getElementById("input-del");
const selectDel=document.getElementById("selectDel");
const noname=document.getElementById("noname");
const leadsFromLocal=JSON.parse(localStorage.getItem("tabs"));//convert the string to array

//Need because when the user comes again then the my leads will content the pervious tabs
if(leadsFromLocal){
    chrome.storage.local.get(["tabs"],function(result){
        if(result.tabs){
            myleads=result.tabs;
        }else{
            myleads=[];
        }
    });
}


//saving the tabs with chrome
saveTab.addEventListener("click", function () {
    let noted=inputel.value;
    inputel.value="";
    //query is asyn function and hence the inputel="" was runnning before query
    chrome.tabs.query(
        { active: true, currentWindow: true },
        function (tabs) {
            console.log(typeof(myleads));
            myleads.push({url:tabs[0].url,
                        note:noted}
            );
            chrome.storage.local.set({
                tabs:myleads
            });
        }
    );
    //inputel.value="";
});

//displaying the tabs
function renderleads(leads){
    let listel="";
    for(let i=0;i<leads.length;i++){
    //store as string
    listel += `
    <li>
        <a href="${leads[i].url}" target="_blank">${leads[i].url}</a>
       <small>  ${leads[i].note}</small>
    </li>
`;
}
ulEl.innerHTML=listel;
}
inputShow.addEventListener("click",function(){
     ulEl.style.display = "";
    ulEls.style.display = "none";
    noname.style.display="none";
    inputDel.style.display="none";
    renderleads(myleads);
});

//Deleting by using the checkbox

//Displaying the checkbox
function Displaycheck(leads){

    let listel = "";

    for(let i = 0; i < leads.length; i++){

        listel += `
            <li>
                <input type="checkbox" class="checkeditem" value="${i}">
                <a href="${leads[i].url}" target="_blank">${leads[i].url}</a>
                <small>  ${leads[i].note}</small>
            </li>
        `;
    }

    ulEls.innerHTML = listel;
}

//Deleting logic
function DeletingSelected(leads){
    const checkboxes=document.querySelectorAll(".checkeditem");
    let updatedList=[];
    for(let i=0;i<leads.length;i++){
        if(!checkboxes[i].checked){
            updatedList.push({url:leads[i].url,note:leads[i].note});
        }
    }
    chrome.storage.local.set({tabs:updatedList});
    myleads=updatedList;
    renderleads(myleads);
}

//deleting all at onces
inputDel.addEventListener("click",function(){
        chrome.storage.local.clear();
        myleads=[];
        inputDel.style.display="none";
        ulEls.style.display="none";
        noname.style.display="none";
        renderleads(myleads);
})

//Event handler
selectDel.addEventListener("click", function() {
    Displaycheck(myleads);
    noname.style.display="";
    ulEls.style.display="";
    ulEl.style.display="none";
    inputDel.style.display="";
});

//actully deleting
noname.addEventListener("click",function(){
     DeletingSelected(myleads);
     noname.style.display="none";
     ulEls.style.display="none";
     ulEl.style.display="";
     inputDel.style.display="none";
});



