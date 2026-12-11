//==========================
//clock
//==========================

function updateClock()
{
    const clock = document.getElementById("clock");
     
    if(clock)
    {
        clock.textContent = new Date().toLocaleTimeString();

    }
}

updateClock();
setInterval(updateClock, 1000);


//==========================
//ROVER DATA
//==========================

const rovers =  [
    {id:"R-01", zone:"Library", status:"online", battery:92, temperature:34, distance : 1},
    {id:"R-02", zone:"Admin Block", status:"Online", battery:1, temperature:33, distance : 1.5},
    {id:"R-03", zone:"R&D Block", status:"Online", battery:12, temperature:34, distance : 2},
    {id:"R-04", zone:"Hostel Gate", status:"Online", battery:82, temperature:32, distance : 1.8},
    {id:"R-05", zone:"Food Court", status:"Online", battery:11, temperature:30, distance : 1.6},
    {id:"R-06", zone:"Sports Area", status:"Online", battery:96, temperature:34, distance : 2.1}
];

function updateDashboard()
{
    //==========================
    //Change Online Count
    //==========================
    const online = rovers.filter(rover => rover.status === "Online").length;
    const onlineCount = document.getElementById("online-count");
    onlineCount.textContent = online + "/" + rovers.length;  

    //==========================
    //Calculate Average Battery
    //==========================

    const totalBattery = rovers.reduce((sum, rover) => sum + rover.battery,0);
    const average = totalBattery / rovers.length;
    const averageBattery =  document.getElementById("average-battery");
   averageBattery.textContent = Math.round(average) + "%";

   //==========================
    //Calculate Alert count
    //==========================
    const alertCount = rovers.reduce((count, rover) => {
        return count + (rover.battery < 20 ? 1 : 0) + (rover.temperature > 35 ? 1 : 0);

    }, 0 );
    const alertElement = document.getElementById("alert-count");
    alertElement.textContent = alertCount;
    //==========================
    //Calculate Distance
    //==========================
    const distance = rovers.reduce((sum, rover) => sum + rover.distance, 0);
    const distanceElement = document.getElementById("distance");
    distanceElement.textContent = distance.toFixed(1) + "km";
}
updateDashboard();
//==========================
// Create selected rover
//==========================
let selectedRover = rovers[0];
let visibleRovers = rovers;
//=========================
//Render Fleet Data
//==========================
function renderFleet()
{
    const fleetBody = document.getElementById("fleet-body");
    fleetBody.innerHTML = "";
    for (const rover of visibleRovers) {
        const row = document.createElement("tr");
        row.dataset.roverId = rover.id;
        row.innerHTML = `
            <td>${rover.id}</td>
            <td>${rover.zone}</td>
            <td>${rover.status}</td>
            <td>${rover.battery}%</td>
            <td>${rover.temperature}</td>
        `;
        fleetBody.appendChild(row);
        if (rover.id === selectedRover.id) {
            row.classList.add("selected-row");
        }
    }
}
renderFleet(rovers);

document.getElementById("fleet-body").addEventListener("click", function(event) {
    const row = event.target.closest("tr[data-rover-id]");
    if (!row) return;

    selectedRover = rovers.find(rover => rover.id === row.dataset.roverId);
    renderFleet();
});

//===========================
//Render Fleet Data by search
//============================

document.getElementById("rover-search").addEventListener(
    "input",function() {
      const searchText=this.value.toLowerCase();
      visibleRovers = rovers.filter(rover =>
        rover.id.toLowerCase().includes(searchText)
      );
      renderFleet();
    }
);

//===========================
//Simulated Rover Telemetry
//============================

function simulateRoverData(){
    rovers.forEach(rover=>{
        if(rover.status !=="Online") return;

        rover.battery=Math.max(0,rover.battery-Math.random()*0.1);

        if(rover.battery===0)
            rover.status="Offline";

        rover.temperature+=(Math.random()-0.5)*0.8;
        rover.temperature=Math.max(25,Math.min(55,rover.temperature));
    });
        updateDashboard();
        renderFleet();
        renderAlerts();
    
}
simulateRoverData();
setInterval(simulateRoverData,2000);

//===========================
//Create Alerts
//============================

function renderAlerts(){
    const alertList = document.getElementById("alert-list");
    alertList.innerHTML = "";

    for(let rover of rovers)
    {
        if(rover.battery < 20)
        {
            alertList.innerHTML += `
            <div class="alert">
            ${rover.id} Battery is Low : ${Math.round(rover.battery)} %    
            </div>
            ` ;
        }
         if(rover.temperature > 35)
        {
            alertList.innerHTML += `
            <div class="alert">
            ${rover.id} Temperature is high : ${Math.round(rover.temperature)} %    
            </div>
            ` ;
        }
    }
}

renderAlerts();