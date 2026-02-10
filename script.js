const G = 6.67*(10**-11);

function calculatePeriod() {
    let radius = parseFloat (document.getElementById("input-radius").value);
    let massOfStar = parseFloat (document.getElementById("input-massofstar").value);
    let period = Math.sqrt(
        (4*(Math.PI**2)*(radius**3)) / 
        (G * massOfStar)
    );

    let output= `The calculated period is ${period}`;
    document.getElementById("result-period").innerText = output;
}