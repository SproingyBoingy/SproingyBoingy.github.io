let painter = document.getElementById("canvas").getContext("2d")
let x = 10
let y = 10
let goal = 0
let goal2 = 0
let X = 0
setInterval(drawX, 2000)

function drawX () {
    if (X === 0) {
        drawSquares()
    } else if (X === 1) {

    } else if (X === 2) {

    } else if (X === 3) {

    } else if (X === 4) {

    } else if (X === 5) {
        
    }
    X += 1
    if (X === 6) {
        X = 0
    }
}

function drawSquares () {
    drawBackground()
    y = 10
    goal2 = 0
    while (goal2 < 13) {
        x = 10
        goal = 0
        while (goal < 13) {
            painter.fillStyle = "#FF0000"
            painter.fillRect(x, y, 20, 20)
            x += 30
            goal += 1
        }
        y += 30
        goal2 += 1
    }
}

function drawBackground () {
    painter.fillStyle = "#000000"
    painter.fillRect(0, 0, 400, 400)
}