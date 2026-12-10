//Base Variables
let painter = document.getElementById("canvas").getContext("2d")
let flash = document.getElementById("flashButton").addEventListener("click", onClick)
let x = 30
let y = 350
let dx = 2.5
let dy = 2.5
let isRight = false
let isLeft = false
let isUp = false
let isDown = false
document.body.addEventListener("keydown", onKeyDown)
document.body.addEventListener("keyup", onKeyUp)
setInterval(drawFrame, 30)

//Player Controls
function onKeyDown (event_object) {
    if (event_object.key === "d") {
        isRight = true
    } else if (event_object.key === "a") {
        isLeft = true
    } else if (event_object.key === "w") {
        isUp = true
    } else if (event_object.key === "s") {
        isDown = true
    }
}

function onKeyUp (event_object) {
    if (event_object.key === "d") {
        isRight = false
    } else if (event_object.key === "a") {
        isLeft = false
    } else if (event_object.key === "w") {
        isUp = false
    } else if (event_object.key === "s") {
        isDown = false
    }
}

//Frame Creation
function drawPlayer () {
    painter.fillStyle = "#FF0000"
    painter.fillRect (x, y, 20, 20)
}

function drawBackground () {
    painter.fillStyle = "#000000"
    painter.fillRect (0, 0, 400, 400)
}

function drawMaze () {
    painter.fillStyle = "#00FF00"
    painter.fillRect (0, 0, 10, 400)
    painter.fillRect (0, 0, 400, 10)
    painter.fillRect (390, 0, 10, 400)
    painter.fillRect (0, 390, 400, 10)
    painter.fillRect (0, 320, 150, 10)
    painter.fillRect (140, 200, 10, 130)
    painter.fillRect (210, 100, 10, 300)
}


function onClick () {
    let cooldown = "5"
    document.getElementById("cooldown").innerHTML = cooldown
}

function drawFrame () {
    if (isRight) {
        x += dx
    }
    if (x + dx > 370) {
        x = 30
        y = 350
    }
    if (isLeft) {
        x -= dx
    }
    if (x < 10) {
        x = 30
        y = 350
    }
    if (isUp) {
        y -= dy
    }
    if (y < 10) {
        x = 30
        y = 350
    }
    if (isDown) {
        y += dy
    }
    if (y + dy > 380) {
        x = 30
        y = 350
    }
    if (y > 370) {
        x = 30
        y = 350
    }


    drawBackground()
    drawPlayer()
    drawMaze()
    isXyInRect()
    tickDown()
}