document.querySelector("#button").addEventListener("click", onclick)
document.body.addEventListener("keypress", onenter)

function onclick () {
    let nh = document.getElementById("normal_hours").valueAsNumber
    let nr = document.getElementById("normal_rate").valueAsNumber
    let or = document.getElementById("overtime_rate").valueAsNumber
    let hw = document.getElementById("hours_worked").valueAsNumber

    let result
    if (hw > nh) {
        result = (hw - nh) * or + nh *nr
    } else {
        result = hw * nr
    }

    document.getElementById("result").innerHTML = "$" + result
}
