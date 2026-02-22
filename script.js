// Load availability from localStorage
let availability = JSON.parse(localStorage.getItem("availability")) || {
  date:"",
  morning:[],
  evening:[]
};

// Always load appointments fresh from storage
function getAppointments(){
  return JSON.parse(localStorage.getItem("appointments")) || [];
}

function login(){
 if(u.value==="doctor" && p.value==="123"){
   document.getElementById("docLogin").classList.add("hidden");
   document.getElementById("doctor").classList.remove("hidden");
 } else alert("Wrong login");
}

/* Generate 10 min slots */
function makeSlots(start,end){
 let out=[];
 let t=start;
 while(t < end){
   out.push(t);
   let [h,m]=t.split(":").map(Number);
   m+=10;
   if(m>=60){h++; m-=60;}
   t=(h<10?"0":"")+h+":"+(m<10?"0":"")+m;
 }
 return out;
}

function setAvailability(){

 if(!docDate.value) return alert("Select date");

 availability.date = docDate.value;

 availability.morning = (mStart.value && mEnd.value && mStart.value<mEnd.value)
   ? makeSlots(mStart.value, mEnd.value)
   : [];

 availability.evening = (eStart.value && eEnd.value && eStart.value<eEnd.value)
   ? makeSlots(eStart.value, eEnd.value)
   : [];

 if(availability.morning.length===0 && availability.evening.length===0)
   return alert("Set at least one session");

 localStorage.setItem("availability",JSON.stringify(availability));

 alert("Availability Saved");
}

function loadSlots(){

 timeSlot.innerHTML="";
 if(!session.value) return;

 let arr = session.value==="morning"
   ? availability.morning
   : availability.evening;

 let appointments = getAppointments();

 arr.forEach(t=>{
   let booked = appointments.some(a =>
     a.time===t &&
     a.date===availability.date &&
     a.session===session.value
   );

   if(!booked){
     let option=document.createElement("option");
     option.value=t;
     option.text=t;
     timeSlot.add(option);
   }
 });

 if(timeSlot.options.length===0){
   let option=document.createElement("option");
   option.text="No slots available";
   timeSlot.add(option);
 }
}

function book(){

 if(!pname.value || !pmobile.value || !timeSlot.value)
   return alert("Fill all");

 let appointments = getAppointments();

 appointments.push({
   name:pname.value,
   age:page.value,
   mobile:pmobile.value,
   date:availability.date,
   session:session.value,
   time:timeSlot.value
 });

 localStorage.setItem("appointments",JSON.stringify(appointments));

 alert("Appointment Booked");

 pname.value="";
 page.value="";
 pmobile.value="";
}

function clearAll(){
 if(confirm("Are you sure to clear all history?")){
   localStorage.removeItem("appointments");
   alert("All history cleared");
 }
}

function showAppointments(){
 let list = document.getElementById("list");
 if(!list) return;

 list.innerHTML="";
 let appointments = getAppointments();

 if(appointments.length===0){
   list.innerHTML="<tr><td colspan='5'>No Appointments</td></tr>";
   return;
 }

 appointments.forEach(a=>{
   list.innerHTML+=`
   <tr>
     <td>${a.name}</td>
     <td>${a.mobile}</td>
     <td>${a.date}</td>
     <td>${a.session}</td>
     <td>${a.time}</td>
   </tr>`;
 });
}

document.addEventListener("DOMContentLoaded", showAppointments);
document.addEventListener("DOMContentLoaded", function(){

  // Load doctor availability
  let availability = JSON.parse(localStorage.getItem("availability")) || {};

  // If patient page has showDate field
  let dateField = document.getElementById("showDate");

  if(dateField && availability.date){
    dateField.value = availability.date;
  }

  // Also load appointments if view page
  showAppointments();
});