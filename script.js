// LOGIN
function login(){
  let role=document.getElementById("role").value;
  localStorage.setItem("user",JSON.stringify({role}));
  location.href=role+".html";
}

// LOGOUT
function logout(){
  localStorage.removeItem("user");
  location.href="login.html";
}

// SWITCH SECTION
function show(id){
  document.querySelectorAll(".section").forEach(s=>s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// CREATE TRANSPORT
function createTransport(){

  let fname = document.getElementById("fname").value;
  let phone = document.getElementById("phone").value;
  let from = document.getElementById("from").value;
  let to = document.getElementById("to").value;
  let crop = document.getElementById("crop").value.toLowerCase();
  let load = document.getElementById("load").value;
  let distance = document.getElementById("distance").value;

  if(!fname || !phone || !from || !to || !crop || !load || !distance){
    alert("Fill all fields");
    return;
  }

  let rate = 0;

  if(crop.includes("wheat") || crop.includes("rice")){
    rate = 20;
  }
  else if(crop.includes("fruit") || crop.includes("vegetable")){
    rate = 30;
  }

  let price = distance * rate;

  let data = {
    fname, phone, from, to, crop, load, distance, price
  };

  let arr = JSON.parse(localStorage.getItem("req")) || [];
  arr.push(data);
  localStorage.setItem("req", JSON.stringify(arr));

  alert("Transport Created ✅");
}

  let arr=JSON.parse(localStorage.getItem("req"))||[];
  arr.push(data);
  localStorage.setItem("req",JSON.stringify(arr));
  alert("Created");


// SHOW REQUESTS (FARMER)
r.innerHTML += `
<div class="card">
  <p><b>Name:</b> ${d.fname}</p>
  <p><b>Phone:</b> ${d.phone}</p>
  <p><b>Route:</b> ${d.from} → ${d.to}</p>
  <p><b>Crop:</b> ${d.crop}</p>
  <p><b>Load:</b> ${d.load} kg</p>
  <p><b>Distance:</b> ${d.distance} km</p>
  <p><b>Price:</b> ₹${d.price}</p>
</div>
`;
// DRIVER VIEW + ACCEPT
let all=document.getElementById("allRequests");
if(all){
  let arr=JSON.parse(localStorage.getItem("req"))||[];
  arr.forEach((d,i)=>{
    all.innerHTML+=`
    <div class="card">
      ${d.from} → ${d.to} (${d.crop})
      <button onclick="accept(${i})">Accept</button>
    </div>`;
  });
}

function accept(i){
  alert("Request Accepted");
}