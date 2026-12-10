let painter = document.getElementById("canvas").getContext("2d")
let x = 10
let y = 10
let goal = 0
setInterval(drawSquares, 2000)


function drawSquares () {
    while (goal < 10) {
        painter.fillStyle = "#FF0000"
        painter.fillRect(x, y, 20, 20)
        x += 30
    }

    drawBackground()
}

function drawBackground () {
    painter.fillStyle = "#000000"
    painter.fillRect(0, 0, 400, 400)
}