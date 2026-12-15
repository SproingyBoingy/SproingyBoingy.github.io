//Base Variables
let painter = document.getElementById("canvas").getContext("2d")
let flash = document.getElementById("flashButton").addEventListener("click", onClick)
let x = 30
let y = 350
let dx = 2.5
let dy = 2.5
let lx = 10
let ly = 330
let isRight = false; let isLeft = false; let isUp = false; let isDown = false
let backgroundColor = "#000000"
let cooldown = 0
let flashCooldown = 0
let maze = []
let w1, w2, w3, w4
let dead = false
document.body.addEventListener("keydown", onKeyDown)
document.body.addEventListener("keyup", onKeyUp)
setInterval(drawFrame, 50)
path()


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

function restart () {
    x = 30
    y = 350
    lx = 10
    ly = 330
    dead = false
}

//Frame Creation
function drawPlayer () {
    painter.fillStyle = "#FFFFFF"
    painter.fillRect(lx, ly, 60, 60)
    painter.fillStyle = "#FF0000"
    painter.fillRect (x, y, 20, 20)
}

function drawBackground () {
    painter.fillStyle = backgroundColor
    painter.fillRect (0, 0, 400, 400)
}

function path () {
    //Zach taught me how to use arrays, let's goooooooo
    //Arrays are sooooooo much easier and SUPER useful
    maze.push (0, 0, 10, 400)
    maze.push (0, 0, 400, 10)
    maze.push (390, 0, 10, 400)
    maze.push (0, 390, 400, 10)

    maze.push (0, 320, 150, 10)
    maze.push (140, 170, 10, 160)
    maze.push (210, 100, 10, 300)
    maze.push (60, 100, 150, 10)
    maze.push (60, 100, 10, 150)
    maze.push (60, 0, 10, 60)
    maze.push (110, 50, 10, 50)
    maze.push (160, 0, 10, 60)

    maze.push (220, 40, 10, 10)
    maze.push (260, 70, 10, 10)
    maze.push (300, 50, 10, 10)
    maze.push (340, 90, 10, 10)
    maze.push (300, 100, 10, 10)
    maze.push (260, 130, 10, 10)
    maze.push (340, 30, 10, 10)
    maze.push (340, 140, 10, 10)

    maze.push (210, 170, 80, 10)
    maze.push (320, 170, 80, 10)
    maze.push (210, 230, 110, 10)
    maze.push (350, 230, 50, 10)
    maze.push (250, 290, 150, 10)

    maze.push (250, 290, 10, 70)
    maze.push (290, 330, 10, 70)
}

function drawMaze() {
    painter.fillStyle = "#000000"
    let loop = 0
    for (i = 0; i < maze.length; i++) {
        w1 = w2
        w2 = w3
        w3 = w4
        w4 = maze[i]
        loop++
        if (loop == 4) {
            painter.fillRect (w1, w2, w3, w4)
            if (x + 5 >= w1 && x + 5 <= w1 + w3 && y + 5 >= w2 && y + 5 <= w2 + w4) {
                dead = true
            }
            w1 = 0; w2 = 0; w3 = 0; w4 = 0; loop = 0
        }
    }
}

function onClick () {
    if (document.getElementById("flashButton").disabled === false) {
        cooldown = 10
        backgroundColor = "#FFFFFF"
        flashCooldown = 1
    }
    document.getElementById("flashButton").disabled = true
}

function drawFrame () {
    drawBackground()
    drawPlayer()
    drawMaze()
    document.getElementById("cooldown").innerHTML = cooldown.toFixed(2)
    cooldown -= 50 * 0.001
    flashCooldown -= 50 * 0.001
    if (dead === true) {
        restart()
    }
    if (cooldown <= 0) {
       cooldown = 0
       document.getElementById("flashButton").disabled = false
    }
    if (flashCooldown <= 0) {
        backgroundColor = "#000000"
    }
    if (isRight) {
        x += dx
        lx += dx
    }
    if (x + dx > 370) {
        x = 30
        y = 350
        lx = 10
        ly = 330
    }
    if (isLeft) {
        x -= dx
        lx -= dx
    }
    if (x < 10) {
        x = 30
        y = 350
        lx = 10
        ly = 330
    }
    if (isUp) {
        y -= dy
        ly -= dy
    }
    if (y < 10) {
        x = 30
        y = 350
        lx = 10
        ly = 330
    }
    if (isDown) {
        y += dy
        ly += dy
    }
    if (y + dy > 380) {
        x = 30
        y = 350
        lx = 10
        ly = 330
    }
    if (y > 370) {
        x = 30
        y = 350
        lx = 10
        ly = 330
    }
    if (collide()) {
        x = 30
        y = 350
        lx = 10
        ly = 330
    }
}