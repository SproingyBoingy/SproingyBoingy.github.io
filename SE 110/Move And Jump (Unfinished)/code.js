let painter = document.getElementById("canvas").getContext("2d")
let x = 10
let y = 190
let dx = 10
let dy = 10
let isRight = false
let isLeft = false
let upSteps = 6
let isJump = false
document.body.addEventListener("keydown", onkeydown)
document.body.addEventListener("keyup", onkeyup)
setInterval(drawFrame, 30)

function onkeydown (event_object) {
    if (event_object.key === "d") {
        isRight = true
    } else if (event_object.key === "a") {
        isLeft = true
    } else if (event_object.key === "w") {
        isJump = true
    }
}

function onkeyup (event_object) {
    if (event_object.key === "d") {
        isRight = false
    } else if (event_object.key === "a") {
        isLeft = false
    }
}

function drawPlayer () {
    painter.fillStyle = "#FF0000"
    painter.fillRect(x, y, 20, 20)
}

function drawBackground () {
    painter.fillStyle = "#000000"
    painter.fillRect(0, 0, 400, 400)
}

function drawFrame () {
    y += dy
    if (isRight) {
        x += dx
    }
    if (x + 20 > 400) {
        x = 380
    }
    if (isLeft) {
        x -= dx
    }
    if (x < 0) {
        x = 0
    }
    if (isJump) {
        upSteps += 1
        if (upSteps < 6) {
            y -= dy
        } else if (upSteps > 12) {
            y += dy
        } else {
            upSteps = 0
            isJump = false
        }
    }
    if (y > 380) {
        y = 380
    }

    drawBackground()
    drawPlayer()
}