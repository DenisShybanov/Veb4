let loadedUsers=[];

function init(){

    const mainDiv=document.getElementById("main");

    const header=document.createElement("header");
    const main=document.createElement("main");
    const footer=document.createElement("footer");

    mainDiv.append(header,main,footer);

    const leftPanel=document.createElement("div");
    const content=document.createElement("div");
    const rightPanel=document.createElement("div");

    leftPanel.id="leftPanel";
    content.id="content";
    rightPanel.id="rightPanel";

    main.append(leftPanel,content,rightPanel);

    const loader=document.createElement("div");
    loader.className="loader";
    content.append(loader);

    setTimeout(()=>{

        loader.remove();

        const text=document.createElement("h3");
        text.innerText="No users";

        const btn=document.createElement("button");
        btn.innerText="Get Users";

        content.append(text,btn);

        btn.onclick=loadUsers;

    },1000);

    const pages=["User Rating","News","Contacts","About"];

    pages.forEach(p=>{
        const b=document.createElement("button");
        b.innerText=p;
        b.onclick=()=>content.innerHTML=`<h2>${p}</h2>`;
        header.append(b);
    });

    const current=document.createElement("div");
    const newUsers=document.createElement("div");

    current.innerText="Current users: 0";

    const list=document.createElement("ul");

    getNewUsers().forEach(u=>{
        const li=document.createElement("li");
        li.innerText=u.firstname;
        list.append(li);
    });

    newUsers.append("New users:",list);

    footer.append(current,newUsers);

    setTimeout(()=>{

        const input=document.createElement("input");
        const btn=document.createElement("button");
        btn.innerText="Search";

        btn.onclick=()=>{

            const rows=document.querySelectorAll("tbody tr");

            rows.forEach(r=>{
                r.style.background="";

                if(r.innerText.includes(input.value)){
                    r.style.background="yellow";
                }

            });

        };

        leftPanel.append(input,btn);

    },1000);

}

async function loadUsers(){

    const content=document.getElementById("content");
    content.innerHTML="<div class='loader'></div>";

    loadedUsers=await fetchUsers();

    const table=document.createElement("table");

    const thead=document.createElement("thead");
    const tbody=document.createElement("tbody");

    const tr=document.createElement("tr");

    ["Lastname","Firstname","Score"].forEach(h=>{
        const th=document.createElement("th");
        th.innerText=h;
        tr.append(th);
    });

    thead.append(tr);

    loadedUsers.forEach(u=>{

        const row=document.createElement("tr");

        row.innerHTML=`
        <td>${u.lastname}</td>
        <td>${u.firstname}</td>
        <td>${u.score}</td>
        `;

        tbody.append(row);

    });

    table.append(thead,tbody);

    content.innerHTML="";
    content.append(table);

    showScoreSum();

}

function showScoreSum(){

    const right=document.getElementById("rightPanel");

    const sum=loadedUsers.reduce((s,u)=>s+u.score,0);

    right.innerHTML=`Total score: ${sum}`;

}

window.onload=init;

document.body.appendChild(div)
const element=document.getElementById("main")